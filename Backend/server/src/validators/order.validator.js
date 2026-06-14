import { z } from "zod";
import { PAYMENT_METHODS } from "../constants/index.js";

const addressSchema = z.object({
  label: z.string().trim().optional().default("Home"),
  street: z.string().trim().min(3, "Street address is required"),
  city: z.string().trim().min(2, "City is required"),
  province: z.string().trim().min(2, "Province is required"),
  postalCode: z.string().trim().optional().default(""),
});

export const placeOrderSchema = z.object({
  shippingAddress: addressSchema,
  paymentMethod: z.enum(Object.values(PAYMENT_METHODS), {
    errorMap: () => ({ message: "Invalid payment method" }),
  }),
  notes: z.string().trim().max(300).optional().default(""),
});

export const updateOrderStatusSchema = z.object({
  orderStatus: z.string().min(1, "Order status is required"),
  note: z.string().trim().max(200).optional().default(""),
});