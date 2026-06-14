import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import { HTTP_STATUS } from "../constants/index.js";
import * as wishlistService from "../services/wishlist.service.js";

export const getWishlist = asyncHandler(async (req, res) => {
  const wishlist = await wishlistService.getWishlist(req.user._id);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, wishlist, "Wishlist fetched"));
});

export const toggleWishlist = asyncHandler(async (req, res) => {
  const { wishlist, added } = await wishlistService.toggleWishlist(
    req.user._id,
    req.params.productId
  );
  const message = added ? "Added to wishlist" : "Removed from wishlist";
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, { wishlist, added }, message));
});