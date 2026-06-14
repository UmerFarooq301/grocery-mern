import Category from "../models/category.model.js";
import ApiError from "../utils/ApiError.js";
import { deleteImage } from "../utils/uploadImage.js";

export const getAllCategories = async (includeInactive = false) => {
  const filter = includeInactive ? {} : { isActive: true };
  return Category.find(filter).sort({ sortOrder: 1, createdAt: -1 });
};

export const getCategoryBySlug = async (slug) => {
  const category = await Category.findOne({ slug, isActive: true });
  if (!category) throw new ApiError(404, "Category not found");
  return category;
};

export const createCategory = async (data, file) => {
  const image = file
    ? { url: file.path, publicId: file.filename }
    : { url: "", publicId: "" };

  const category = await Category.create({ ...data, image });
  return category;
};

export const updateCategory = async (id, data, file) => {
  const category = await Category.findById(id);
  if (!category) throw new ApiError(404, "Category not found");

  if (file) {
    await deleteImage(category.image.publicId);
    data.image = { url: file.path, publicId: file.filename };
  }

  Object.assign(category, data);
  await category.save();
  return category;
};

export const deleteCategory = async (id) => {
  const category = await Category.findById(id);
  if (!category) throw new ApiError(404, "Category not found");

  await deleteImage(category.image.publicId);
  await category.deleteOne();
};

export const toggleCategoryStatus = async (id) => {
  const category = await Category.findById(id);
  if (!category) throw new ApiError(404, "Category not found");
  category.isActive = !category.isActive;
  await category.save();
  return category;
};