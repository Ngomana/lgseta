export const ACCOUNT_STATUS = {
  ACTIVE: "active", // User account is fully active
  INACTIVE: "inactive", // User has not activated their account or has opted out temporarily
  PENDING: "pending", // Awaiting user or admin action (e.g., email verification)
  SUSPENDED: "suspended", // Temporarily suspended (e.g., payment failure, disciplinary)
} as const;

export type AccountStatus =
  (typeof ACCOUNT_STATUS)[keyof typeof ACCOUNT_STATUS];
