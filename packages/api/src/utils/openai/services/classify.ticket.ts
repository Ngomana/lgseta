import { RawAIClassification } from "@athlon/types";
import { openai } from "../openai";
import { SYSTEM_PROMPT } from "../prompts/ticket.classifier";

// =========================
// classifyTicket
// =========================
export async function classifyTicket(description: string): Promise<RawAIClassification> {
  if (!description?.trim()) throw new Error("Description cannot be empty");
  if (description.length > 2000) throw new Error("Description is too long (Max 2000 characters)");

  const completion = await openai.chat.completions.create({
    model: "gpt-4o",
    temperature: 0.2,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: `Analyze this support request:\n\n${description}` },
    ],
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) throw new Error("No response received from OpenAI");

  let parsed: unknown;
  try {
    parsed = JSON.parse(content);
  } catch (e) {
    throw new Error(`Failed to parse OpenAI response as JSON: ${(e as Error).message}`);
  }

  // Runtime validation
  const o = parsed as Partial<RawAIClassification>;
  const baseOk = [
    "Bug Report",
    "Feature Request",
    "Technical Support",
    "Change Request",
    "Asset Ticket",
  ].includes(String(o.base_category_title));
  const subOk = [
    "Account Management",
    "Email & Communication",
    "Network & Connectivity",
    "Software & Applications",
    "Hardware & Equipment",
    "Security & Access",
    "Other",
  ].includes(String(o.subcategory_title));
  const priOk = ["Urgent", "High", "Medium", "Low"].includes(String(o.priority_title));

  if (!o.title || !baseOk || !subOk || !priOk) {
    throw new Error("OpenAI returned an invalid response format");
  }
  if (o.suggested_tags && (!Array.isArray(o.suggested_tags) || o.suggested_tags.some(t => typeof t !== "string"))) {
    throw new Error("Invalid suggested_tags");
  }

  return o as RawAIClassification;
}