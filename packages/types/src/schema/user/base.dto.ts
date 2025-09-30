import z from "zod";
import { ROLES } from "../../constants/roles.constants";

export const baseSchema = z.object({
  user_id: z.number(),
  user_role: z.enum(Object.values(ROLES) as [string, ...string[]]),
});

export type TBaseDto = z.infer<typeof baseSchema>;
