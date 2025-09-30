// Define allowed categories and colors as constants for better maintainability
export const ALLOWED_CATEGORIES = [
  "Troubleshooting",
  "Security",
  "Productivity",
  "Best Practices",
  "Maintenance",
  "Access & Authentication"
] as const;

export const ALLOWED_COLORS = [
  "bg-blue-500",
  "bg-green-500",
  "bg-pink-500",
  "bg-purple-500",
  "bg-yellow-500",
  "bg-orange-500"
] as const;

export const ALLOWED_ICONS = [
  "monitor",
  "shield",
  "zap",
  "check-circle",
  "settings",
  "key"
] as const;