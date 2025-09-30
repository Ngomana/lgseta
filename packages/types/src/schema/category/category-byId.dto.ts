import z from "zod";

export const categoryByIdDto = z.object({
  categoryId: z.number().min(1, { message: "CategoryId is required" }),
});

export type TCategoryByIdDto = z.infer<typeof categoryByIdDto>;
