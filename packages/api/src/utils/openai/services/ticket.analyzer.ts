import { RawAIClassification } from "@athlon/types";
import { classifyTicket } from "./classify.ticket";

// =========================
// Back-compat wrapper
// =========================
export async function analyzeTicketDescription(description: string): Promise<RawAIClassification> {
  return classifyTicket(description);
}
