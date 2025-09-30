import { AITipsResponse } from "@athlon/types";
import { cleanJsonResponse } from "./clean.json";
import { ALLOWED_CATEGORIES, ALLOWED_COLORS, ALLOWED_ICONS } from "@athlon/types";

export function parseAndValidateResponse(content: string): AITipsResponse[] {
  let parsed: unknown;
  
  try {
    // Clean the content to remove markdown code blocks if present
    const cleanedContent = cleanJsonResponse(content);
    parsed = JSON.parse(cleanedContent);
  } catch (parseError) {
    console.error('Error parsing JSON:', parseError);
    console.error('Raw content:', content);
    throw new Error('Failed to parse tips response as JSON');
  }

  if (!Array.isArray(parsed)) {
    throw new Error('Invalid response format: Expected an array');
  }

  if (parsed.length !== 6) {
    throw new Error(`Invalid response format: Expected 6 tips, got ${parsed.length}`);
  }

  // Validate each tip
  const validatedTips: AITipsResponse[] = parsed.map((item: any, index: number) => {
    const tipNumber = index + 1;
    
    // Type guards for required fields
    if (typeof item.id !== 'number') {
      throw new Error(`Tip ${tipNumber}: id must be a number`);
    }
    if (typeof item.title !== 'string' || item.title.length === 0 || item.title.length > 50) {
      throw new Error(`Tip ${tipNumber}: title must be a non-empty string under 50 characters`);
    }
    if (typeof item.content !== 'string' || item.content.length < 110 || item.content.length > 180) {
      throw new Error(`Tip ${tipNumber}: content must be 110-180 characters, got ${item.content.length}`);
    }
    if (typeof item.category !== 'string' || !ALLOWED_CATEGORIES.includes(item.category as any)) {
      throw new Error(`Tip ${tipNumber}: category must be one of: ${ALLOWED_CATEGORIES.join(', ')}`);
    }
    if (typeof item.icon !== 'string' || !ALLOWED_ICONS.includes(item.icon as any)) {
      throw new Error(`Tip ${tipNumber}: icon must be one of: ${ALLOWED_ICONS.join(', ')}`);
    }
    if (typeof item.color !== 'string' || !ALLOWED_COLORS.includes(item.color as any)) {
      throw new Error(`Tip ${tipNumber}: color must be one of: ${ALLOWED_COLORS.join(', ')}`);
    }

    return {
      id: item.id,
      title: item.title,
      content: item.content,
      category: item.category,
      icon: item.icon,
      color: item.color
    };
  });

  // Ensure unique IDs
  const ids = validatedTips.map(tip => tip.id);
  const uniqueIds = new Set(ids);
  if (uniqueIds.size !== ids.length) {
    throw new Error('Duplicate tip IDs found');
  }

  return validatedTips;
}
