import z from "zod";

export const updateStatusDto = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  disabled: z.boolean().optional(),
  is_default: z.boolean().optional(),
});

export type UpdateStatusDto = z.infer<typeof updateStatusDto>;
