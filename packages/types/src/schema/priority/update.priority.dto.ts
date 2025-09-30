import z from "zod";

export const updatePriorityDto = z.object({
  title: z.string().min(2).max(100),
  description: z.string().min(2).max(500).optional(),
  color: z.string().min(2).max(20).optional(),
  response_time: z.number().min(1).optional(),
  response_unit: z.enum(["Minutes", "Hours", "Days"]).optional(),
  resolution_time: z.number().min(1).optional(),
  resolution_unit: z.enum(["Minutes", "Hours", "Days"]).optional(),
  updated_at: z.date(),
});

export type TUpdatePriorityDto = z.infer<typeof updatePriorityDto>;
