import z from "zod";
import { categorySchema } from "./category.schema";

export const updateCategoryDto = z.object({
  id: categorySchema.shape.id,
  project_id: categorySchema.shape.project_id,
  title: categorySchema.shape.title,
  description: categorySchema.shape.title,
});

export type TUpdateCategoryDto = z.infer<typeof updateCategoryDto>;
