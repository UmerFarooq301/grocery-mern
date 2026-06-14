import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import { HTTP_STATUS } from "../constants/index.js";
import * as userService from "../services/user.service.js";

export const getProfile = asyncHandler(async (req, res) => {
  const user = await userService.getProfile(req.user._id);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, user, "Profile fetched"));
});

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await userService.updateProfile(req.user._id, req.body, req.files?.[0]);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, user, "Profile updated"));
});

export const changePassword = asyncHandler(async (req, res) => {
  await userService.changePassword(
    req.user._id,
    req.body.currentPassword,
    req.body.newPassword
  );
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, {}, "Password changed successfully"));
});

export const getAddresses = asyncHandler(async (req, res) => {
  const addresses = await userService.getAddresses(req.user._id);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, addresses, "Addresses fetched"));
});

export const addAddress = asyncHandler(async (req, res) => {
  const addresses = await userService.addAddress(req.user._id, req.body);
  res.status(HTTP_STATUS.CREATED).json(new ApiResponse(HTTP_STATUS.CREATED, addresses, "Address added"));
});

export const updateAddress = asyncHandler(async (req, res) => {
  const addresses = await userService.updateAddress(req.user._id, req.params.addressId, req.body);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, addresses, "Address updated"));
});

export const deleteAddress = asyncHandler(async (req, res) => {
  const addresses = await userService.deleteAddress(req.user._id, req.params.addressId);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, addresses, "Address deleted"));
});

export const setDefaultAddress = asyncHandler(async (req, res) => {
  const addresses = await userService.setDefaultAddress(req.user._id, req.params.addressId);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, addresses, "Default address updated"));
});

export const getAllUsers = asyncHandler(async (req, res) => {
  const result = await userService.getAllUsers(req.query);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, result, "Users fetched"));
});

export const toggleUserStatus = asyncHandler(async (req, res) => {
  const user = await userService.toggleUserStatus(req.user._id, req.params.userId);
  const message = user.isActive ? "User activated" : "User deactivated";
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, user, message));
});