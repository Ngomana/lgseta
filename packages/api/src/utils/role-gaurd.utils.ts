import { TRoles } from "@athlon/types";
/**
 * Maps a role to its corresponding handler logic.
 * Throws an error if the role is unauthorized.
 */
export function roleGuard<T>(
  role: TRoles,
  handlers: Partial<Record<TRoles, () => T>>,
): T {
  const handler = handlers[role];
  if (!handler) {
    throw new Error("Unauthorized");
  }
  return handler();
}
