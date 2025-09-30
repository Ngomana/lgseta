import { pgTable, serial, varchar, text, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { ticketTable } from "../schema";
import { assetTable } from "./asset.table";


export const emailAlertsTable = pgTable("email_alerts", {
  id: serial("id").primaryKey(),
  
  email_subject: varchar("email_subject", { length: 500 }).notNull(),
  email_body: text("email_body").notNull(),
  email_from: varchar("email_from", { length: 200 }),
  email_date: timestamp("email_date").notNull(),
  
  alert_type: varchar("alert_type", { length: 50 }),
  asset_name: varchar("asset_name", { length: 100 }),
  severity: varchar("severity", { length: 20 }),
  alert_details: text("alert_details"),
  
  processed: boolean("processed").default(false),
  ticket_created: boolean("ticket_created").default(false),
  ticket_id: integer("ticket_id").references(() => ticketTable.id),
  asset_id: integer("asset_id").references(() => assetTable.id),
  
  processing_error: text("processing_error"),
  created_at: timestamp("created_at").defaultNow(),
});