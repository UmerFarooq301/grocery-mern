import { z } from "zod";

export const createCategorySchema = z.object({
  name: z.string().trim().min(2).max(50),
  description: z.string().trim().max(200).optional().default(""),
  sortOrder: z.coerce.number().min(0).optional().default(0),
});

export const updateCategorySchema = createCategorySchema.partial();