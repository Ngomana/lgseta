import z from "zod";

export const passwordResetDtoSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email" }),
});

export type TPasswordResetDto = z.infer<typeof passwordResetDtoSchema>;
