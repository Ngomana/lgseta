import { z } from "zod";
import { profileImageSchema, accountStatusSchema } from "../../constants/user.constant";

// ===== INPUT SCHEMAS =====

const PASSWORD_CHARACTER_MIN_LENGTH = 8;

export const createUserSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z
    .string()
    .min(PASSWORD_CHARACTER_MIN_LENGTH, {
      message: `Password must be at least ${PASSWORD_CHARACTER_MIN_LENGTH} characters`,
    })
    .regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, {
      message: "Password must contain at least one letter and one number",
    }),
  confirmPassword: z
    .string()
    .min(PASSWORD_CHARACTER_MIN_LENGTH, {
      message: `Password must be at least ${PASSWORD_CHARACTER_MIN_LENGTH} characters`,
    })
    .regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, {
      message: "Password must contain at least one letter and one number",
    }),
  role_id: z.number().int().positive("Role ID must be a positive integer"),
  account_status: accountStatusSchema.default("active"),
  // Account details
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  contact_number: z.string().optional(),
  profile_image: profileImageSchema.optional()
});

export type CreateUserInput = z.infer<typeof createUserSchema>;