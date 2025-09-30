import { z } from "zod";

export const GetCommentDto = z.object({
  id: z.number().int().positive().optional(),
  ticket_id: z.number().int().positive(),
  user_id: z.number().int().positive(),
  content: z.string().max(5000).min(1),
  created_at: z.string().datetime().optional(),
  updated_at: z.string().datetime().optional(),
  isInitial: z.boolean().default(false),
  is_deleted: z.boolean().default(false),
  // Add the new joined user fields
  author_name: z.string(),
  author_role: z.string(),
});

export const PostCommentDto = z.object({
  ticket_id: z.number().int().positive(),
  content: z.string().max(5000).min(1),
  isInitial: z.boolean().default(false),
});


export type GetCommentDetails = z.infer<typeof GetCommentDto>;

export type PostCommentDetails = z.infer<typeof PostCommentDto>;
