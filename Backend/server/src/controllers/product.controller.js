import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import { HTTP_STATUS } from "../constants/index.js";
import * as productService from "../services/product.service.js";

export const getProducts = asyncHandler(async (req, res) => {
  const result = await productService.getProducts(req.query);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, result, "Products fetched"));
});

export const getProductBySlug = asyncHandler(async (req, res) => {
  const product = await productService.getProductBySlug(req.params.slug);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, product, "Product fetched"));
});

export const createProduct = asyncHandler(async (req, res) => {
  const product = await productService.createProduct(req.body, req.files);
  res.status(HTTP_STATUS.CREATED).json(new ApiResponse(HTTP_STATUS.CREATED, product, "Product created"));
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await productService.updateProduct(req.params.id, req.body, req.files);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, product, "Product updated"));
});

export const deleteProduct = asyncHandler(async (req, res) => {
  await productService.deleteProduct(req.params.id);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, {}, "Product deleted"));
});

export const addReview = asyncHandler(async (req, res) => {
  const product = await productService.addReview(
    req.params.id,
    req.user._id,
    req.user.name,
    req.body
  );
  res.status(HTTP_STATUS.CREATED).json(new ApiResponse(HTTP_STATUS.CREATED, product, "Review added"));
});

export const getFeaturedProducts = asyncHandler(async (req, res) => {
  const products = await productService.getFeaturedProducts(req.query.limit);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, products, "Featured products fetched"));
});

export const getRelatedProducts = asyncHandler(async (req, res) => {
  const product = await productService.getProductById(req.params.id);
  const related = await productService.getRelatedProducts(product._id, product.category._id);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, related, "Related products fetched"));
});