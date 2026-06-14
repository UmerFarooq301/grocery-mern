import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import { HTTP_STATUS } from "../constants/index.js";
import * as cartService from "../services/cart.service.js";

export const getCart = asyncHandler(async (req, res) => {
  const cart = await cartService.getCart(req.user._id);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, cart, "Cart fetched"));
});

export const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;
  const cart = await cartService.addToCart(req.user._id, productId, quantity);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, cart, "Item added to cart"));
});

export const updateCartItem = asyncHandler(async (req, res) => {
  const cart = await cartService.updateCartItem(req.user._id, req.params.itemId, req.body.quantity);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, cart, "Cart updated"));
});

export const removeFromCart = asyncHandler(async (req, res) => {
  const cart = await cartService.removeFromCart(req.user._id, req.params.itemId);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, cart, "Item removed from cart"));
});

export const clearCart = asyncHandler(async (req, res) => {
  await cartService.clearCart(req.user._id);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, {}, "Cart cleared"));
});