import z from "zod";

export const categoryDto = z.object({
  project_id: z
    .number()
    .min(1, { message: "ProjectId is required" })
    .optional(),
  title: z
    .string()
    .min(1, { message: "Title is required" })
    .transform((val) => val.trim()), // trim spaces before validation
  description: z.string().min(1, { message: "Description is required" }),
});

export type TCategoryDto = z.infer<typeof categoryDto>;
