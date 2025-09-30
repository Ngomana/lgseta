import z from "zod";
import { categoryByIdDto } from "./category-byId.dto";
import { categoryDto } from "./category.dto";

export const categorySchema = categoryDto.extend({
  id: categoryByIdDto.shape.categoryId,
  user_id: z.number(),
  deactivated: z.boolean(),
  created_at: z.date().optional(),
  updated_at: z.date().optional(),
});

export type TCategorySchema = z.infer<typeof categorySchema>;
