import Order from "../models/order.model.js";
import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";
import ApiError from "../utils/ApiError.js";
import { paginate } from "../utils/paginate.js";
import { ORDER_STATUS, PAYMENT_STATUS, PAYMENT_METHODS } from "../constants/index.js";
import { v2 as cloudinary } from "cloudinary";

const SHIPPING_THRESHOLD = 2000;
const SHIPPING_CHARGE = 150;
const FREE_SHIPPING_AMOUNT = 0;

const calculateShipping = (itemsPrice) =>
  itemsPrice >= SHIPPING_THRESHOLD ? FREE_SHIPPING_AMOUNT : SHIPPING_CHARGE;

const VALID_STATUS_TRANSITIONS = {
  [ORDER_STATUS.PENDING]: [ORDER_STATUS.CONFIRMED, ORDER_STATUS.CANCELLED],
  [ORDER_STATUS.CONFIRMED]: [ORDER_STATUS.PROCESSING, ORDER_STATUS.CANCELLED],
  [ORDER_STATUS.PROCESSING]: [ORDER_STATUS.SHIPPED, ORDER_STATUS.CANCELLED],
  [ORDER_STATUS.SHIPPED]: [ORDER_STATUS.DELIVERED],
  [ORDER_STATUS.DELIVERED]: [ORDER_STATUS.REFUNDED],
  [ORDER_STATUS.CANCELLED]: [],
  [ORDER_STATUS.REFUNDED]: [],
};

const COD_METHODS = [PAYMENT_METHODS.COD];

export const placeOrder = async (userId, { shippingAddress, paymentMethod, notes }) => {
  const cart = await Cart.findOne({ user: userId }).populate(
    "items.product",
    "name images price discountPrice stock isActive unit"
  );

  if (!cart || cart.items.length === 0) throw new ApiError(400, "Your cart is empty");

  const unavailableItems = [];
  const insufficientStockItems = [];

  for (const item of cart.items) {
    if (!item.product || !item.product.isActive) {
      unavailableItems.push(item.product?.name || "Unknown product");
      continue;
    }
    if (item.product.stock < item.quantity) {
      insufficientStockItems.push(`${item.product.name} (available: ${item.product.stock})`);
    }
  }

  if (unavailableItems.length > 0)
    throw new ApiError(400, `These products are no longer available: ${unavailableItems.join(", ")}`);
  if (insufficientStockItems.length > 0)
    throw new ApiError(400, `Insufficient stock for: ${insufficientStockItems.join(", ")}`);

  const orderItems = cart.items.map((item) => ({
    product: item.product._id,
    name: item.product.name,
    image: item.product.images[0]?.url || "",
    unit: item.product.unit,
    quantity: item.quantity,
    price: item.price,
  }));

  const itemsPrice = Math.round(orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100) / 100;
  const shippingPrice = calculateShipping(itemsPrice);
  const totalPrice = Math.round((itemsPrice + shippingPrice) * 100) / 100;

  const order = await Order.create({
    user: userId,
    items: orderItems,
    shippingAddress,
    itemsPrice,
    shippingPrice,
    totalPrice,
    paymentMethod,
    notes,
    paymentStatus: PAYMENT_STATUS.PENDING,
    statusHistory: [{ status: ORDER_STATUS.PENDING, note: "Order placed successfully" }],
  });

  for (const item of cart.items) {
    await Product.findByIdAndUpdate(item.product._id, { $inc: { stock: -item.quantity } });
  }

  cart.items = [];
  await cart.save();

  return order.populate("items.product", "name slug");
};

export const uploadPaymentScreenshot = async (orderId, userId, file) => {
  const order = await Order.findOne({ _id: orderId, user: userId });
  if (!order) throw new ApiError(404, "Order not found");

  if (COD_METHODS.includes(order.paymentMethod))
    throw new ApiError(400, "Screenshot upload is not required for Cash on Delivery");

  if (order.orderStatus === ORDER_STATUS.CANCELLED)
    throw new ApiError(400, "Cannot upload screenshot for a cancelled order");

  if (order.paymentScreenshot?.publicId) {
    await cloudinary.uploader.destroy(order.paymentScreenshot.publicId);
  }

  const result = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "grocery/payment-screenshots", resource_type: "image" },
      (error, result) => (error ? reject(error) : resolve(result))
    );
    stream.end(file.buffer);
  });

  order.paymentScreenshot = {
    url: result.secure_url,
    publicId: result.public_id,
    uploadedAt: new Date(),
  };
  order.paymentStatus = PAYMENT_STATUS.SCREENSHOT_UPLOADED;

  order.statusHistory.push({
    status: order.orderStatus,
    note: "Payment screenshot uploaded by customer",
  });

  await order.save();
  return order;
};

export const getMyOrders = async (userId, query) => {
  const { page, limit, skip, buildMeta } = paginate(query);
  const filter = { user: userId };
  if (query.status) filter.orderStatus = query.status;

  const [orders, total] = await Promise.all([
    Order.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Order.countDocuments(filter),
  ]);

  return { orders, pagination: buildMeta(total) };
};

export const getOrderById = async (orderId, userId, isAdmin = false) => {
  const filter = { _id: orderId };
  if (!isAdmin) filter.user = userId;

  const order = await Order.findOne(filter).populate("user", "name email phone");
  if (!order) throw new ApiError(404, "Order not found");

  return order;
};

export const cancelOrder = async (orderId, userId) => {
  const order = await Order.findOne({ _id: orderId, user: userId });
  if (!order) throw new ApiError(404, "Order not found");

  const cancellableStatuses = [ORDER_STATUS.PENDING, ORDER_STATUS.CONFIRMED];
  if (!cancellableStatuses.includes(order.orderStatus))
    throw new ApiError(400, `Order cannot be cancelled once it is ${order.orderStatus}`);

  for (const item of order.items) {
    await Product.findByIdAndUpdate(item.product, { $inc: { stock: item.quantity } });
  }

  order.orderStatus = ORDER_STATUS.CANCELLED;
  order.statusHistory.push({ status: ORDER_STATUS.CANCELLED, note: "Cancelled by customer" });

  await order.save();
  return order;
};

export const getAllOrders = async (query) => {
  const { page, limit, skip, buildMeta } = paginate(query);
  const filter = {};
  if (query.status) filter.orderStatus = query.status;
  if (query.paymentStatus) filter.paymentStatus = query.paymentStatus;
  if (query.search) {
    filter.$or = [
      { orderNumber: { $regex: query.search, $options: "i" } },
    ];
  }

  const [orders, total] = await Promise.all([
    Order.find(filter)
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Order.countDocuments(filter),
  ]);

  return { orders, pagination: buildMeta(total) };
};

export const updateOrderStatus = async (orderId, newStatus, note = "") => {
  const order = await Order.findById(orderId);
  if (!order) throw new ApiError(404, "Order not found");

  const allowedNext = VALID_STATUS_TRANSITIONS[order.orderStatus];
  if (!allowedNext.includes(newStatus))
    throw new ApiError(400, `Cannot transition order from "${order.orderStatus}" to "${newStatus}"`);

  order.orderStatus = newStatus;
  order.statusHistory.push({ status: newStatus, note });

  if (newStatus === ORDER_STATUS.DELIVERED) {
    order.deliveredAt = new Date();
    order.paymentStatus = PAYMENT_STATUS.PAID;
  }

  if (newStatus === ORDER_STATUS.CANCELLED) {
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: item.quantity } });
    }
  }

  await order.save();
  return order;
};

export const verifyPayment = async (orderId) => {
  const order = await Order.findById(orderId);
  if (!order) throw new ApiError(404, "Order not found");

  if (!order.paymentScreenshot?.url)
    throw new ApiError(400, "No payment screenshot uploaded yet");

  order.paymentStatus = PAYMENT_STATUS.PAID;
  order.statusHistory.push({ status: order.orderStatus, note: "Payment verified by admin" });

  await order.save();
  return order;
};

export const getOrderStats = async () => {
  const [statusStats, revenueStats] = await Promise.all([
    Order.aggregate([{ $group: { _id: "$orderStatus", count: { $sum: 1 } } }]),
    Order.aggregate([
      { $match: { orderStatus: ORDER_STATUS.DELIVERED } },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalPrice" },
          totalOrders: { $sum: 1 },
          avgOrderValue: { $avg: "$totalPrice" },
        },
      },
    ]),
  ]);

  return {
    byStatus: statusStats,
    revenue: revenueStats[0] || { totalRevenue: 0, totalOrders: 0, avgOrderValue: 0 },
  };
};