import {
  pgTable,
  serial,
  integer,
  timestamp,
  boolean,
  text,
} from "drizzle-orm/pg-core";
import { userTable } from "../users/user.table";

// Categories - dynamic content that root admins can manage
export const categoryTable = pgTable("categories", {
  id: serial("id").primaryKey(),
  parent_id: integer("parent_id").references((): any => categoryTable.id), // For subcategories
  title: text("title").notNull().unique(), // Global categories
  prefix: text("prefix").unique(), // For ticket numbering
  description: text("description").notNull(),
  sort_order: integer("sort_order").default(0).notNull(),
  last_ticket_number: integer("last_ticket_number").default(0).notNull(),
  is_active: boolean("is_active").default(true),
  created_by: integer("created_by").references(() => userTable.id).notNull(),
  created_at: timestamp("created_at").defaultNow(),
  updated_at: timestamp("updated_at").defaultNow(),
});