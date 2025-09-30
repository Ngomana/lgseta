import z from "zod";
import { categorySchema } from "./category.schema";

export const disableCategoryDto = z.object({
  id: categorySchema.shape.id,
  project_id: categorySchema.shape.project_id,
  deactivated: categorySchema.shape.deactivated,
});

export type TDisableCategoryDto = z.infer<typeof disableCategoryDto>;
