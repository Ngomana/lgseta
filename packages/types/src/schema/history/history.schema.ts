import { z } from "zod";
import { historyDto } from "./history.dto";

export const historySchema = historyDto.extend({
  id: z.number().int().optional(),
  user_id: z.number().int(),
  created_at: z.date(),
  updated_at: z.date(),
});

export type THistory = z.infer<typeof historySchema>;
