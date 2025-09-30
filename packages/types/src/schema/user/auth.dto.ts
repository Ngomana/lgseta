import z from "zod";

export const authDtoSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email" }),
  password: z
    .string(),
});

export type GetAuthInput = z.infer<typeof authDtoSchema>;
