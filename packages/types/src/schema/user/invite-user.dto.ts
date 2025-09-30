import { z } from "zod";

export const inviteUserDtoSchema = z.object({
  email: z.string().email(),
  firstname: z.string().min(1),
  lastname: z.string().min(1),
});

// Accept either a single object or an array of objects
export const inviteUserDtoOrArraySchema = z.union([
  inviteUserDtoSchema,
  z.array(inviteUserDtoSchema),
]);

export type TInviteUserDto = z.infer<typeof inviteUserDtoSchema>;
export type TInviteUserDtoOrArray = z.infer<typeof inviteUserDtoOrArraySchema>;
