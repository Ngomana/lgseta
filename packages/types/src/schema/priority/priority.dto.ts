import z from "zod";

export const priorityDto = z.object({
  project_id: z.number(),
  title: z.string().min(1, { message: "Priority title is required" }),
  description: z
    .string()
    .min(1, { message: "Priority description is required" }),

  minimum_response_time: z.number(),
  minimum_response_unit: z.enum(["Minutes", "Hours", "Days"]),

  maximum_resolution_time: z.number(),
  maximum_resolution_unit: z.enum(["Minutes", "Hours", "Days"]),

  color: z.string().optional(),
});

export type GetPriorityDetails = z.infer<typeof priorityDto>;
