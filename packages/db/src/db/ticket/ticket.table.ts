import {
  pgTable,
  serial,
  integer,
  text,
  varchar,
  timestamp,
  boolean,
} from "drizzle-orm/pg-core";
import { userTable } from "../users/user.table";
import { categoryTable, priorityTable, statusTable } from "../schema";

export const ticketTable = pgTable("tickets", {
  id: serial("id").primaryKey(),
  user_id: integer("user_id").references(() => userTable.id).notNull(),
  status_id: integer("status_id").references(() => statusTable.id).notNull(),
  priority_id: integer("priority_id").references(() => priorityTable.id).notNull(),
  category_id: integer("category_id").references(() => categoryTable.id).notNull(),
  assigned_to: integer("assigned_to").references(() => userTable.id),
  assigned_by: integer("assigned_by").references(() => userTable.id),
  //auto generated on the server
  ticket_number: text("ticket_number").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  solution_details: text("solution_details"),
  solution_type: varchar("solution_type", { length: 255 }),
  notes: text("notes"),
  //timestamps
  created_at: timestamp("created_at").defaultNow(),
  updated_at: timestamp("updated_at").defaultNow(),
  assigned_at: timestamp("assigned_at").defaultNow(),
  is_deleted: boolean("is_deleted").default(false).notNull(),
  //track updates
  updated_by: integer("updated_by").references(() => userTable.id),
  closed_by: integer("closed_by").references(() => userTable.id),
  closed_at: timestamp("closed_at"),
});
