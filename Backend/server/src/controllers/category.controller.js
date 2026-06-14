import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import { HTTP_STATUS } from "../constants/index.js";
import * as categoryService from "../services/category.service.js";

export const getAllCategoriesAdmin = asyncHandler(async (req, res) => {
  const categories = await categoryService.getAllCategories(true);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, categories, "All categories fetched"));
});

export const getCategories = asyncHandler(async (req, res) => {
  const includeInactive = req.user?.role === "admin";
  const categories = await categoryService.getAllCategories(includeInactive);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, categories, "Categories fetched"));
});

export const getCategoryBySlug = asyncHandler(async (req, res) => {
  const category = await categoryService.getCategoryBySlug(req.params.slug);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, category, "Category fetched"));
});

export const createCategory = asyncHandler(async (req, res) => {
  const category = await categoryService.createCategory(req.body, req.files?.[0]);
  res.status(HTTP_STATUS.CREATED).json(new ApiResponse(HTTP_STATUS.CREATED, category, "Category created"));
});

export const updateCategory = asyncHandler(async (req, res) => {
  const category = await categoryService.updateCategory(req.params.id, req.body, req.files?.[0]);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, category, "Category updated"));
});

export const deleteCategory = asyncHandler(async (req, res) => {
  await categoryService.deleteCategory(req.params.id);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, {}, "Category deleted"));
});

export const toggleCategoryStatus = asyncHandler(async (req, res) => {
  const category = await categoryService.toggleCategoryStatus(req.params.id);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, category, "Category status updated"));
});