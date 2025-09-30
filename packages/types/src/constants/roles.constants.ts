export const ROLES = {
  DEV: "dev",
  ROOT_ADMIN: "root",
  ADMIN: "admin",
  USER: "user",
} as const;

export type TRoles = (typeof ROLES)[keyof typeof ROLES];
