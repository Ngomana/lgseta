// ===== BASE SCHEMAS =====
import { z } from "zod";

export const profileImageSchema = z.object({
  url: z.string().url().optional(),
  filename: z.string().optional(),
  size: z.number().optional()
});

export const accountStatusSchema = z.enum(["active", "inactive", "suspended", "pending"]);

export const sortBySchema = z.enum(["created_at", "email", "first_name", "last_name"]);

export const sortOrderSchema = z.enum(["asc", "desc"]);
