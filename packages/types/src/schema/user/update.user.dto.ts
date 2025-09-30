import { z } from "zod";

// ===== BASE SCHEMAS =====

export const profileImageSchema = z.object({
  url: z.string().url().optional(),
  filename: z.string().optional(),
  size: z.number().optional()
});

export const accountStatusSchema = z.enum(["active", "inactive", "suspended", "pending"]);

export const sortBySchema = z.enum(["created_at", "email", "first_name", "last_name"]);

export const sortOrderSchema = z.enum(["asc", "desc"]);

export const updateUserSchema = z.object({
  id: z.number().int().positive(),
  email: z.string().email().optional(),
  password: z.string().min(8).optional(),
  role_id: z.number().int().positive().optional(),
  account_status: accountStatusSchema.optional(),
  // Account details
  first_name: z.string().min(1).optional(),
  last_name: z.string().min(1).optional(),
  contact_number: z.string().optional(),
  profile_image: profileImageSchema.optional()
});

export type UpdateUserInput = z.infer<typeof updateUserSchema>;