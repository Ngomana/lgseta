import { z } from "zod";
import { GetCommentDetails } from "./comment.dto";

// export const commentsSchema = GetCommentDetails.extend({
//   id: GetCommentDetails.shape.id,
//   ticket_id: z.number().int().positive(),
//   user_id: z.number().int().positive(),
//   content: z.string().max(5000).min(1),
//   created_at: z.string().datetime().optional(),
//   updated_at: z.string().datetime().optional(),
//   isInitial: z.boolean().default(false),
//   is_deleted: z.boolean().default(false),
//   // Add the new joined user fields
//   author_name: z.string(),
//   author_role: z.string(),
//   author_email: z.string().optional(),
// });

// export type TCommentsSchema = z.infer<typeof commentsSchema>;
