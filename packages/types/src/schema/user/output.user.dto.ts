import { z } from "zod";
import { profileImageSchema, accountStatusSchema } from "../../constants/user.constant";
// ===== OUTPUT SCHEMAS =====

export const userOutputSchema = z.object({
  id: z.number(),
  email: z.string(),
  role_id: z.number(),
  account_status: accountStatusSchema,
  created_at: z.date(),
  updated_at: z.date(),
  // Account details
  full_name: z.string(),
  contact_number: z.string().nullable(),
  profile_image: profileImageSchema.nullable(),
  // Role details
  role_type: z.enum(["root", "admin", "user", "dev"])
});

export const paginationSchema = z.object({
  page: z.number(),
  limit: z.number(),
  total: z.number(),
  totalPages: z.number(),
  hasMore: z.boolean()
});

export const userListResponseSchema = z.object({
  success: z.boolean(),
  data: z.array(userOutputSchema),
  pagination: paginationSchema
});

export const userResponseSchema = z.object({
  success: z.boolean(),
  data: userOutputSchema
});

export const userMutationResponseSchema = z.object({
  success: z.boolean(),
  data: userOutputSchema,
  message: z.string()
});

export const deleteResponseSchema = z.object({
  success: z.boolean(),
  message: z.string()
});

export type UserOutput = z.infer<typeof userOutputSchema>;
export type PaginationOutput = z.infer<typeof paginationSchema>;
export type UserListResponse = z.infer<typeof userListResponseSchema>;
export type UserResponse = z.infer<typeof userResponseSchema>;
export type UserMutationResponse = z.infer<typeof userMutationResponseSchema>;