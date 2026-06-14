import { z } from "zod";

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(50).optional(),
  phone: z.string().trim().max(20).optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain at least one uppercase letter")
    .regex(/[0-9]/, "Must contain at least one number"),
}).refine((data) => data.currentPassword !== data.newPassword, {
  message: "New password must be different from current password",
  path: ["newPassword"],
});

export const addAddressSchema = z.object({
  label: z.string().trim().max(20).optional().default("Home"),
  street: z.string().trim().min(3, "Street is required"),
  city: z.string().trim().min(2, "City is required"),
  province: z.string().trim().min(2, "Province is required"),
  postalCode: z.string().trim().optional().default(""),
  isDefault: z.boolean().optional().default(false),
});

export const updateAddressSchema = addAddressSchema.partial();