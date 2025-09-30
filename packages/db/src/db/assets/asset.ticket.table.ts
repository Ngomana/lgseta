import { integer, serial, timestamp, uniqueIndex, pgTable } from "drizzle-orm/pg-core";
import { ticketTable } from "../schema";
import { assetTable } from "./asset.table";

export const assetTicketTable = pgTable("asset_tickets", {
  id: serial("id").primaryKey(),
  asset_id: integer("asset_id").references(() => assetTable.id).notNull(),
  ticket_id: integer("ticket_id").references(() => ticketTable.id).notNull(),
  created_at: timestamp("created_at").defaultNow(),
}, (table) => ({
  uniqueAssetTicket: uniqueIndex("unique_asset_ticket").on(table.asset_id, table.ticket_id),
}));