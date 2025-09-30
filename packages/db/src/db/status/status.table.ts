import {
  boolean,
  pgTable,
  serial,
  text,
  timestamp,
  integer,
  pgEnum,
} from "drizzle-orm/pg-core";

// Statuses for tickets - e.g., Open, In Progress, Closed, etc.
export const statusEnum = pgEnum("status_enum", [
  "Open",
  "In Progress",
  "Pending",
  "Resolved",
  "Closed",
  "Overdue",
]);

export const statusTable = pgTable("status", {
  id: serial("id").primaryKey(),
  title: statusEnum("title").notNull().unique(), // 'Open', 'In Progress', etc.
  description: text("description").notNull(),
  color: text("color"),
  is_default: boolean("is_default").default(false),
  disabled: boolean("disabled").default(false),
  sort_order: integer("sort_order").notNull(), // Add this for consistent ordering
  created_at: timestamp("created_at").defaultNow(),
});