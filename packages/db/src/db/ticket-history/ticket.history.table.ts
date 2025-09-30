

//create a ticket history table to log changes to tickets, especially the solution_details, solution_type, notes
import {
  pgTable,
  serial,
  integer,
  text,
  varchar,
  timestamp,
} from "drizzle-orm/pg-core";
import { ticketTable } from "../ticket/ticket.table";
import { userTable } from "../users/user.table";

export const ticketHistoryTable = pgTable("ticket_history", {
  id: serial("id").primaryKey(),
  ticket_id: integer("ticket_id").references(() => ticketTable.id).notNull(),
  changed_by: integer("changed_by").references(() => userTable.id).notNull(),
  change_type: varchar("change_type", { length: 255 }).notNull(), //e.g. "Status Change", "Priority Change", "Solution Update"
  old_value: text("old_value"),
  new_value: text("new_value"),
  notes: text("notes"), //additional notes about the change
  created_at: timestamp("created_at").defaultNow().notNull(),
});
