// import mongoose from "mongoose";
// import { ORDER_STATUS, PAYMENT_METHODS, PAYMENT_STATUS } from "../constants/index.js";

// const orderItemSchema = new mongoose.Schema(
//   {
//     product: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Product",
//       required: true,
//     },
//     name: { type: String, required: true },
//     image: { type: String, required: true },
//     unit: { type: String, required: true },
//     quantity: { type: Number, required: true, min: 1 },
//     price: { type: Number, required: true },
//   },
//   { _id: true }
// );

// const addressSchema = new mongoose.Schema(
//   {
//     label: { type: String, default: "Home" },
//     street: { type: String, required: true },
//     city: { type: String, required: true },
//     province: { type: String, required: true },
//     postalCode: { type: String, default: "" },
//   },
//   { _id: false }
// );

// const orderSchema = new mongoose.Schema(
//   {
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },
//     orderNumber: {
//       type: String,
//       unique: true,
//     },
//     items: [orderItemSchema],
//     shippingAddress: {
//       type: addressSchema,
//       required: true,
//     },
//     itemsPrice: { type: Number, required: true },
//     shippingPrice: { type: Number, required: true, default: 0 },
//     discountAmount: { type: Number, default: 0 },
//     totalPrice: { type: Number, required: true },
//     paymentMethod: {
//       type: String,
//       enum: Object.values(PAYMENT_METHODS),
//       required: true,
//     },
//     paymentStatus: {
//       type: String,
//       enum: Object.values(PAYMENT_STATUS),
//       default: PAYMENT_STATUS.PENDING,
//     },
//     orderStatus: {
//       type: String,
//       enum: Object.values(ORDER_STATUS),
//       default: ORDER_STATUS.PENDING,
//     },
//     statusHistory: [
//       {
//         status: { type: String, required: true },
//         changedAt: { type: Date, default: Date.now },
//         note: { type: String, default: "" },
//       },
//     ],
//     deliveredAt: { type: Date },
//     notes: { type: String, trim: true, maxlength: 300, default: "" },
//   },
//   { timestamps: true }
// );

// orderSchema.index({ user: 1, createdAt: -1 });
// // orderSchema.index({ orderNumber: 1 });
// orderSchema.index({ orderStatus: 1 });

// orderSchema.pre("save", async function (next) {
//   if (!this.orderNumber) {
//     const timestamp = Date.now().toString(36).toUpperCase();
//     const random = Math.random().toString(36).substring(2, 6).toUpperCase();
//     this.orderNumber = `ORD-${timestamp}-${random}`;
//   }
//   next();
// });

// const Order = mongoose.model("Order", orderSchema);

// export default Order;



import mongoose from "mongoose";
import { ORDER_STATUS, PAYMENT_METHODS, PAYMENT_STATUS } from "../constants/index.js";

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    name: { type: String, required: true },
    image: { type: String, required: true },
    unit: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true },
  },
  { _id: true }
);

const addressSchema = new mongoose.Schema(
  {
    label: { type: String, default: "Home" },
    street: { type: String, required: true },
    city: { type: String, required: true },
    province: { type: String, required: true },
    postalCode: { type: String, default: "" },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    orderNumber: { type: String, unique: true },
    items: [orderItemSchema],
    shippingAddress: { type: addressSchema, required: true },
    itemsPrice: { type: Number, required: true },
    shippingPrice: { type: Number, required: true, default: 0 },
    discountAmount: { type: Number, default: 0 },
    totalPrice: { type: Number, required: true },
    paymentMethod: {
      type: String,
      enum: Object.values(PAYMENT_METHODS),
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: Object.values(PAYMENT_STATUS),
      default: PAYMENT_STATUS.PENDING,
    },
    paymentScreenshot: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
      uploadedAt: { type: Date },
    },
    orderStatus: {
      type: String,
      enum: Object.values(ORDER_STATUS),
      default: ORDER_STATUS.PENDING,
    },
    statusHistory: [
      {
        status: { type: String, required: true },
        changedAt: { type: Date, default: Date.now },
        note: { type: String, default: "" },
      },
    ],
    deliveredAt: { type: Date },
    notes: { type: String, trim: true, maxlength: 300, default: "" },
  },
  { timestamps: true }
);

orderSchema.index({ user: 1, createdAt: -1 });
orderSchema.index({ orderStatus: 1 });

orderSchema.pre("save", async function (next) {
  if (!this.orderNumber) {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    this.orderNumber = `ORD-${timestamp}-${random}`;
  }
  next();
});

const Order = mongoose.model("Order", orderSchema);

export default Order;