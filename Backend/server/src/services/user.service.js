import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import { deleteImage } from "../utils/uploadImage.js";
import { paginate } from "../utils/paginate.js";

export const getProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(404, "User not found");
  return user;
};

export const updateProfile = async (userId, data, file) => {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(404, "User not found");

  if (file) {
    await deleteImage(user.avatar.publicId);
    user.avatar = { url: file.path, publicId: file.filename };
  }

  if (data.name) user.name = data.name;
  if (data.phone !== undefined) user.phone = data.phone;

  await user.save({ validateBeforeSave: false });
  return user;
};

export const changePassword = async (userId, currentPassword, newPassword) => {
  const user = await User.findById(userId).select("+password");
  if (!user) throw new ApiError(404, "User not found");

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) throw new ApiError(400, "Current password is incorrect");

  user.password = newPassword;
  await user.save();
};

export const getAddresses = async (userId) => {
  const user = await User.findById(userId).select("addresses");
  if (!user) throw new ApiError(404, "User not found");
  return user.addresses;
};

export const addAddress = async (userId, addressData) => {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(404, "User not found");

  if (user.addresses.length >= 5) {
    throw new ApiError(400, "Maximum 5 addresses allowed");
  }

  if (addressData.isDefault || user.addresses.length === 0) {
    user.addresses.forEach((addr) => (addr.isDefault = false));
    addressData.isDefault = true;
  }

  user.addresses.push(addressData);
  await user.save({ validateBeforeSave: false });

  return user.addresses;
};

export const updateAddress = async (userId, addressId, addressData) => {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(404, "User not found");

  const address = user.addresses.id(addressId);
  if (!address) throw new ApiError(404, "Address not found");

  if (addressData.isDefault) {
    user.addresses.forEach((addr) => (addr.isDefault = false));
  }

  Object.assign(address, addressData);
  await user.save({ validateBeforeSave: false });

  return user.addresses;
};

export const deleteAddress = async (userId, addressId) => {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(404, "User not found");

  const address = user.addresses.id(addressId);
  if (!address) throw new ApiError(404, "Address not found");

  const wasDefault = address.isDefault;
  user.addresses.pull(addressId);

  if (wasDefault && user.addresses.length > 0) {
    user.addresses[0].isDefault = true;
  }

  await user.save({ validateBeforeSave: false });
  return user.addresses;
};

export const setDefaultAddress = async (userId, addressId) => {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(404, "User not found");

  const address = user.addresses.id(addressId);
  if (!address) throw new ApiError(404, "Address not found");

  user.addresses.forEach((addr) => (addr.isDefault = false));
  address.isDefault = true;

  await user.save({ validateBeforeSave: false });
  return user.addresses;
};

export const getAllUsers = async (query) => {
  const { page, limit, skip, buildMeta } = paginate(query);

  const filter = {};
  if (query.search) {
    filter.$or = [
      { name: new RegExp(query.search, "i") },
      { email: new RegExp(query.search, "i") },
    ];
  }
  if (query.isActive !== undefined) {
    filter.isActive = query.isActive === "true";
  }

  const [users, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    User.countDocuments(filter),
  ]);

  return { users, pagination: buildMeta(total) };
};

export const toggleUserStatus = async (adminId, targetUserId) => {
  if (adminId.toString() === targetUserId) {
    throw new ApiError(400, "You cannot deactivate your own account");
  }

  const user = await User.findById(targetUserId);
  if (!user) throw new ApiError(404, "User not found");

  if (user.role === "admin") {
    throw new ApiError(403, "Cannot deactivate another admin account");
  }

  user.isActive = !user.isActive;
  await user.save({ validateBeforeSave: false });
  return user;
};