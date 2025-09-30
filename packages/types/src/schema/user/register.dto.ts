import z from "zod";

const PASSWORD_CHARACTER_MIN_LENGTH = 8;
export const registerDtoSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email" }),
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
  firstName: z.string().min(1, { message: "First name is required" }),
  lastName: z.string().min(1, { message: "Last name is required" }),
  contactNumber: z
    .string()
    .min(10, { message: "Contact number should be 10 characters" })
    .max(10, { message: "Contact number should be 10 characters" }),
});

export type TRegisterDto = z.infer<typeof registerDtoSchema>;
