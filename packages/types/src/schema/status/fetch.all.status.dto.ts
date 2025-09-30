import z from "zod";

export const fetchAllStatusDto = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  color: z.string().nullable(),
  is_default: z.boolean(),
  disabled: z.boolean(),
  sort_order: z.number(),
  created_at: z.date(),
});

export type FetchAllStatusDetails = z.infer<typeof fetchAllStatusDto>;
