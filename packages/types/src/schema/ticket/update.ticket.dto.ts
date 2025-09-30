import z from "zod";
import { PostTicketDto } from "./ticket.dto";

export const updateTicketDto = z.object({
  id: z.number(),
  status_id: PostTicketDto.shape.status_id.optional(),
  priority_id: PostTicketDto.shape.priority_id.optional(),
  assigned_to: PostTicketDto.shape.assigned_to.optional(),
  // Updatable fields
  title: PostTicketDto.shape.title.optional(),
  description: PostTicketDto.shape.description.optional(),
  solution_details: z.string().optional(),
  solution_type: z.string().optional(),
  notes: z.string().optional(),
  is_deleted: z.boolean().optional(),
  // Metadata
  updated_by: z.number().optional(),
  updated_at: z.date(),
});

export const updateTicketStatusDto = z.object({
  id: z.number(),
  status_id: z.number(),
  solution_details: z.string().optional(),
  solution_type: z.string().optional(),
  updated_at: z.date(),
  updated_by: z.number().optional(),
});

export const assignTicketDto = z.object({
  id: z.number(),
  assigned_to: z.number().nullable(),
  assigned_by: z.number().nullable(),
  assigned_at: z.date(),
});

export type UpdateTicketDetails = z.infer<typeof updateTicketDto>;

export type UpdateTicketStatus = z.infer<typeof updateTicketStatusDto>;

export type AssignTicketDetails = z.infer<typeof assignTicketDto>;


