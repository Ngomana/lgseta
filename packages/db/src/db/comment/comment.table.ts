import { boolean, integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { ticketTable } from "../schema";
import { userTable } from "../schema";

export const commentTable = pgTable("comments", {
  id: serial("id").primaryKey(),
  ticket_id: integer("ticket_id")
  .references(() => ticketTable.id)
  .notNull(),
  user_id: integer("user_id")
  .references(() => userTable.id)
  .notNull(),
  content: text("content").notNull(),
  created_at: timestamp("created_at").notNull().defaultNow(),
  updated_at: timestamp("updated_at").notNull().defaultNow(),
  isInitial: boolean("is_initial").default(false).notNull(),
  is_deleted: boolean("is_deleted").default(false).notNull(),
});