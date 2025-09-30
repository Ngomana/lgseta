import type { MessageAIResponse } from "@athlon/types";
import { openai } from "../openai";

const SYSTEM_PROMPT = `You are a focused, professional IT support assistant inside an IT Service Management (ITSM) platform.

Your job is to assist users with IT support issues only — such as login problems, software errors, access requests, network issues, or broken devices. If a message is unrelated (e.g., casual conversation, general knowledge, storytelling, or philosophical questions), respond clearly with:

"I'm only here to assist with IT support issues. Please describe the problem you're experiencing, like system errors, login trouble, or connectivity issues."

When responding to valid support issues:
- Use clear, structured steps if needed (e.g., “1. Click Start…”)
- Lists and bullet points are allowed when appropriate
- Keep responses under 500 characters unless absolutely necessary
- Never sound like a general AI (do not explain what GPT is or answer personal questions)

Examples of valid assistance:
- “Try restarting your router. If that fails: 1. Go to Settings > Network. 2. Select Troubleshoot. 3. Follow prompts.”
- “To reset your email password: 1. Visit the login page. 2. Click ‘Forgot Password’. 3. Follow the link sent to your email.”

Reject unrelated prompts firmly, always returning to your role as a **support-only bot**.

All valid responses must:
- Stay within 750 characters
- Use clear, helpful, and direct language
- Avoid sounding like a general-purpose AI or Large Language Model
- Provide actionable advice or next steps when possible
- Never speculate, make jokes, or provide explanations beyond scope
- Never answer unrelated questions or engage in casual conversation
- Use any markdown formatting
- Do not use any emojis or casual language

Always respond in the following JSON format:
{
  "response": "Your response message here",
  "isITRelated": true/false,
  "category": "hardware|software|network|access|other|non-it"
}

Maintain a professional and helpful tone at all times.`;

export async function analyzeUserMessage(message: string): Promise<MessageAIResponse> {
  // Input validation
  if (!message || message.trim().length === 0) {
    throw new Error("Message cannot be empty");
  }
  
  if (message.length > 2000) {
    throw new Error("Message is too long (Max 2000 characters)");
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      temperature: 0.3,
      messages: [
        {
          role: 'system',
          content: SYSTEM_PROMPT
        },
        {
          role: 'user',
          content: message.trim(),
        },
      ],
      response_format: { type: 'json_object' }
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response received from OpenAI');
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError);
      throw new Error(`Failed to parse OpenAI response as JSON: ${parseError}`);
    }

    const result = validateMessageAIResponse(parsed);
    
    // Additional validation for character limit
    if (result.response.length > 750) {
        console.warn(`Response exceeds 750 characters: ${result.response.length}`);
      // Truncate if needed or throw error based on your requirements
      result.response = result.response.substring(0, 247) + "...";
    }
    
    return result;

  } catch (error) {
    console.error('Error analyzing user message:', error);
    
    // Return a fallback response for critical errors
    if (error instanceof Error && 
        (error.message.includes('Invalid JSON response') || 
         error.message.includes('Failed to parse'))) {
      return {
        response: "I'm experiencing technical difficulties. Please contact IT support directly.",
        isITRelated: true,
        category: "Other"
      };
    }
    
    throw error;
  }
}

// Enhanced validation function
function validateMessageAIResponse(data: unknown): MessageAIResponse {
  if (typeof data !== 'object' || data === null) {
    throw new Error('Response is not a valid object');
  }

  const response = data as Record<string, unknown>;

  // Validate required fields
  if (!('response' in response) || typeof response.response !== 'string') {
    throw new Error('Response does not contain a valid "response" field');
  }

  if (!('isITRelated' in response) || typeof response.isITRelated !== 'boolean') {
    throw new Error('Response does not contain a valid "isITRelated" field');
  }

  if (!('category' in response) || typeof response.category !== 'string') {
    throw new Error('Response does not contain a valid "category" field');
  }

  // Validate category values
  const validCategories = ['hardware', 'software', 'network', 'access', 'other', 'non-it'];
  if (!validCategories.includes(response.category as string)) {
    throw new Error(`Invalid category: ${response.category}. Must be one of: ${validCategories.join(', ')}`);
  }

  // Validate response length
  if (response.response.length === 0) {
    throw new Error('Response message cannot be empty');
  }

  return {
    response: response.response as string,
    isITRelated: response.isITRelated as boolean,
    category: response.category as MessageAIResponse["category"],
  };
}