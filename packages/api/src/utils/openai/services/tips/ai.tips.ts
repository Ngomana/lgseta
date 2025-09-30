import type { AITipsResponse } from "@athlon/types";
import { openai } from "../../openai";
import { getFallbackTips } from "./tips.fallback";
import { systemPrompt } from "../../prompts/daily.tips.generator";
import { parseAndValidateResponse } from "./parse.validate";

export async function getDailyTips(): Promise<AITipsResponse[]> {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: systemPrompt
        },
        {
          role: "user",
          content: `Generate 6 fresh, actionable IT support tips for ${new Date().toDateString()}. Return only the JSON array, no additional text or formatting.`
        }
      ],
      max_tokens: 1500,
      temperature: 0.5, // Lower temperature for more consistent formatting
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      throw new Error('No content received from OpenAI');
    }

    // Parse and validate the response
    const result = parseAndValidateResponse(content);

    return result;

  } catch (error) {
    console.error('Error generating daily tips:', error);

    // Return fallback tips instead of throwing
    return getFallbackTips();
  }
}

