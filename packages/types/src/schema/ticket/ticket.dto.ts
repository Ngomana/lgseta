import z from "zod";

export const PostTicketDto = z.object({
  id: z.number().int().positive().optional(),
  user_id: z.number().int().positive().optional(),
  status_id: z.number().int().positive().optional(),
  priority_id: z.number().int().positive().optional(),
  category_id: z.number().int().positive().optional(),
  assigned_to: z.number().int().positive().optional(),
  title: z.string().min(1, { message: "Ticket title is required" }),
  description: z
    .string()
    .min(1, { message: "Ticket description is required" })
    .max(255, { message: "Ticket description is required" }),
  created_at: z.string().datetime().min(1, { message: "Ticket creation date is required" }),
  updated_at: z.string().datetime().min(1, { message: "Ticket update date is required" }),
  assigned_at: z.string().datetime().min(1, { message: "Ticket assigned date is required" }),
});

export const GetTicketDto = z.object({
  id: z.number().int().positive().optional(),
  user_id: z.number().int().positive().optional(),
  status: z.string().optional(),
  priority: z.string().optional(),
  category: z.string().optional(),
  subcategory: z.string().optional(),
  requestor_name: z.string().optional(),
  assigned_to: z.string().optional(),
  ticketNumber: z.string().min(1, { message: "Ticket number is required" }),
  title: z.string().min(1, { message: "Ticket title is required" }),
  description: z
    .string()
    .min(1, { message: "Ticket description is required" })
    .max(255, { message: "Ticket description is required" }),
  created_at: z.string().datetime().min(1, { message: "Ticket creation date is required" }),
  updated_at: z.string().datetime().min(1, { message: "Ticket update date is required" }),
  assigned_at: z.string().datetime().min(1, { message: "Ticket assigned date is required" }),
});

export type PostTicketDetails = z.infer<typeof PostTicketDto>;

export type GetTicketDetails = z.infer<typeof GetTicketDto>;
