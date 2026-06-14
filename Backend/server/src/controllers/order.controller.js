// import asyncHandler from "../utils/asyncHandler.js";
// import ApiResponse from "../utils/ApiResponse.js";
// import { HTTP_STATUS } from "../constants/index.js";
// import * as orderService from "../services/order.service.js";

// export const placeOrder = asyncHandler(async (req, res) => {
//   const order = await orderService.placeOrder(req.user._id, req.body);
//   res.status(HTTP_STATUS.CREATED).json(new ApiResponse(HTTP_STATUS.CREATED, order, "Order placed successfully"));
// });

// export const getMyOrders = asyncHandler(async (req, res) => {
//   const result = await orderService.getMyOrders(req.user._id, req.query);
//   res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, result, "Orders fetched"));
// });

// export const getMyOrderById = asyncHandler(async (req, res) => {
//   const order = await orderService.getOrderById(req.params.id, req.user._id, false);
//   res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, order, "Order fetched"));
// });

// export const cancelOrder = asyncHandler(async (req, res) => {
//   const order = await orderService.cancelOrder(req.params.id, req.user._id);
//   res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, order, "Order cancelled"));
// });

// export const getAllOrders = asyncHandler(async (req, res) => {
//   const result = await orderService.getAllOrders(req.query);
//   res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, result, "All orders fetched"));
// });

// export const getOrderById = asyncHandler(async (req, res) => {
//   const order = await orderService.getOrderById(req.params.id, null, true);
//   res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, order, "Order fetched"));
// });

// export const updateOrderStatus = asyncHandler(async (req, res) => {
//   const order = await orderService.updateOrderStatus(
//     req.params.id,
//     req.body.orderStatus,
//     req.body.note
//   );
//   res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, order, "Order status updated"));
// });

// export const getOrderStats = asyncHandler(async (req, res) => {
//   const stats = await orderService.getOrderStats();
//   res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, stats, "Order stats fetched"));
// });

import Order from "../models/order.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import { HTTP_STATUS } from "../constants/index.js";
import * as orderService from "../services/order.service.js";

export const placeOrder = asyncHandler(async (req, res) => {
  const order = await orderService.placeOrder(req.user._id, req.body);
  res.status(HTTP_STATUS.CREATED).json(new ApiResponse(HTTP_STATUS.CREATED, order, "Order placed successfully"));
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const result = await orderService.getMyOrders(req.user._id, req.query);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, result, "Orders fetched"));
});

export const getMyOrderById = asyncHandler(async (req, res) => {
  const order = await orderService.getOrderById(req.params.id, req.user._id, false);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, order, "Order fetched"));
});

export const cancelOrder = asyncHandler(async (req, res) => {
  const order = await orderService.cancelOrder(req.params.id, req.user._id);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, order, "Order cancelled"));
});

export const uploadPaymentScreenshot = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, "Screenshot image is required");
  const order = await orderService.uploadPaymentScreenshot(req.params.id, req.user._id, req.file);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, order, "Payment screenshot uploaded"));
});

export const getAllOrders = asyncHandler(async (req, res) => {
  const result = await orderService.getAllOrders(req.query);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, result, "All orders fetched"));
});

export const getOrderById = asyncHandler(async (req, res) => {
  const order = await orderService.getOrderById(req.params.id, null, true);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, order, "Order fetched"));
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await orderService.updateOrderStatus(req.params.id, req.body.orderStatus, req.body.note);
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, order, "Order status updated"));
});

export const verifyPayment = asyncHandler(async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { paymentStatus: "paid" },
    { new: true }
  );
  if (!order) throw new ApiError(404, "Order not found");
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, order, "Payment verified"));
});

export const getOrderStats = asyncHandler(async (req, res) => {
  const stats = await orderService.getOrderStats();
  res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, stats, "Order stats fetched"));
});