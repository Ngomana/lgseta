import {
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const timeUnitEnum = pgEnum("time_unit", ["Minutes", "Hours", "Days"]);

//priorities enum
export const prioritiesEnum = pgEnum("priorities_enum", [
  "Urgent",
  "High",
  "Medium",
  "Low",
]);

export const priorityTable = pgTable("priorities", {
  id: serial("id").primaryKey(),
  title: prioritiesEnum("title").notNull().unique(), // 'urgent', 'high', 'medium', 'low'
  description: text("description").notNull(),
  // Dynamic SLA times (business can update these)
  response_time: integer("response_time").notNull(),
  response_unit: timeUnitEnum("response_unit").notNull(),
  resolution_time: integer("resolution_time").notNull(),
  resolution_unit: timeUnitEnum("resolution_unit").notNull(),
  // Static UI properties
  color: text("color"),
  sort_order: integer("sort_order").notNull(),
  created_at: timestamp("created_at").defaultNow(),
  updated_at: timestamp("updated_at").defaultNow(), // Track SLA changes
});
