import { z } from "zod";
import { profileImageSchema, accountStatusSchema, sortBySchema, sortOrderSchema } from "../../constants/user.constant";

export const getUsersSchema = z.object({
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(10),
  search: z.string().optional(),
  role_id: z.number().int().positive().optional(),
  account_status: accountStatusSchema.optional(),
  sort_by: sortBySchema.default("created_at"),
  sort_order: sortOrderSchema.default("desc")
});

export const getUserByIdSchema = z.object({
  id: z.number().int().positive()
});

export const deleteUserSchema = z.object({
  id: z.number().int().positive()
});

export type GetUsersInput = z.infer<typeof getUsersSchema>;
export type GetUserByIdInput = z.infer<typeof getUserByIdSchema>;
export type DeleteUserInput = z.infer<typeof deleteUserSchema>;