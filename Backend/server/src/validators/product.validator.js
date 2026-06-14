// import { z } from "zod";

// export const createProductSchema = z.object({
//   name: z.string().trim().min(2).max(100),
//   description: z.string().trim().min(10).max(2000),
//   price: z.coerce.number().min(0),
//   discountPrice: z.coerce.number().min(0).optional().default(0),
//   category: z.string().min(1, "Category is required"),
//   brand: z.string().trim().max(50).optional().default(""),
//   unit: z.string().trim().min(1, "Unit is required"),
//   stock: z.coerce.number().min(0),
//   lowStockThreshold: z.coerce.number().min(0).optional().default(10),
//   isFeatured: z.coerce.boolean().optional().default(false),
//   tags: z.string().optional(),
// }).refine(
//   (data) => !data.discountPrice || data.discountPrice < data.price,
//   { message: "Discount price must be less than original price", path: ["discountPrice"] }
// );

// export const updateProductSchema = createProductSchema.partial();

// export const reviewSchema = z.object({
//   rating: z.coerce.number().min(1).max(5),
//   comment: z.string().trim().min(5).max(500),
// });



import { z } from "zod";

const productBaseSchema = z.object({
  name: z.string().trim().min(2).max(100),
  description: z.string().trim().min(10).max(2000),
  price: z.coerce.number().min(0),
  discountPrice: z.coerce.number().min(0).optional().default(0),
  category: z.string().min(1, "Category is required"),
  brand: z.string().trim().max(50).optional().default(""),
  unit: z.string().trim().min(1, "Unit is required"),
  stock: z.coerce.number().min(0),
  lowStockThreshold: z.coerce.number().min(0).optional().default(10),
  isFeatured: z.coerce.boolean().optional().default(false),
  tags: z.string().optional(),
});

export const createProductSchema = productBaseSchema.refine(
  (data) => !data.discountPrice || data.discountPrice < data.price,
  { message: "Discount price must be less than original price", path: ["discountPrice"] }
);

export const updateProductSchema = productBaseSchema.partial().refine(
  (data) => !data.discountPrice || !data.price || data.discountPrice < data.price,
  { message: "Discount price must be less than original price", path: ["discountPrice"] }
);

export const reviewSchema = z.object({
  rating: z.coerce.number().min(1).max(5),
  comment: z.string().trim().min(5).max(500),
});