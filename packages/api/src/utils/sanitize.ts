import { ZodSchema } from "zod";

export function sanitizeEnumValue<T extends readonly string[]>(
  value: any,
  allowed: T,
  fallback: T[number]
): T[number] {
  return allowed.includes(value) ? value : fallback;
}

export function sanitizeObjectWithEnums<T>(
  raw: any,
  schema: ZodSchema<T>,
  enumFields: Record<string, { allowed: readonly string[], fallback: string }>,
  schemaName = 'Schema'
): T {
  const sanitized = { ...raw };

  for (const [field, { allowed, fallback }] of Object.entries(enumFields)) {
    sanitized[field] = sanitizeEnumValue(sanitized[field], allowed, fallback);
  }

  const result = schema.safeParse(sanitized);

  if (!result.success) {
    console.error(`Invalid data for ${schemaName}`, result.error.format());
    throw new Error(`Invalid data for ${schemaName}`);
  }

  return result.data;
}
