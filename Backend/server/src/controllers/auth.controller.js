import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import { HTTP_STATUS, COOKIE_NAMES } from "../constants/index.js";
import {
  registerUser,
  loginUser,
  logoutUser,
  refreshAccessToken,
  COOKIE_OPTIONS,
} from "../services/auth.service.js";

export const register = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken } = await registerUser(req.body);

  res
    .status(HTTP_STATUS.CREATED)
    .cookie(COOKIE_NAMES.REFRESH_TOKEN, refreshToken, COOKIE_OPTIONS)
    .json(new ApiResponse(HTTP_STATUS.CREATED, { user, accessToken }, "Account created successfully"));
});

export const login = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken } = await loginUser(req.body);

  res
    .status(HTTP_STATUS.OK)
    .cookie(COOKIE_NAMES.REFRESH_TOKEN, refreshToken, COOKIE_OPTIONS)
    .json(new ApiResponse(HTTP_STATUS.OK, { user, accessToken }, "Logged in successfully"));
});

export const logout = asyncHandler(async (req, res) => {
  await logoutUser(req.user._id);

  res
    .status(HTTP_STATUS.OK)
    .clearCookie(COOKIE_NAMES.REFRESH_TOKEN, COOKIE_OPTIONS)
    .json(new ApiResponse(HTTP_STATUS.OK, {}, "Logged out successfully"));
});

export const refreshToken = asyncHandler(async (req, res) => {
  const incomingRefreshToken = req.cookies[COOKIE_NAMES.REFRESH_TOKEN];
  const { accessToken } = await refreshAccessToken(incomingRefreshToken);

  res
    .status(HTTP_STATUS.OK)
    .json(new ApiResponse(HTTP_STATUS.OK, { accessToken }, "Token refreshed"));
});

export const getMe = asyncHandler(async (req, res) => {
  res
    .status(HTTP_STATUS.OK)
    .json(new ApiResponse(HTTP_STATUS.OK, req.user, "User fetched successfully"));
});