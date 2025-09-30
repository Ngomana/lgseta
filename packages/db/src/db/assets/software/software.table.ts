import { pgTable, integer, timestamp, serial, text, boolean } from "drizzle-orm/pg-core";
import { assetTable } from "../asset.table";
import { userTable } from "../../schema";

export const softwareTable = pgTable("software", {
  id: serial("id").primaryKey(),
  asset_id: integer("asset_id").references(() => assetTable.id).notNull(),
  title: text("title").notNull(),
  publisher: text("publisher").notNull(),
  category: text("category"),
  version: text("version"),
  installed: integer("installed"),
  licensed_count: integer("licensed_count"),
  status: text("status"),
  created_at: timestamp("created_at").defaultNow(),
  updated_at: timestamp("updated_at").defaultNow(),
  created_by: integer("created_by").references(() => userTable.id).notNull(),
  updated_by: integer("updated_by").references(() => userTable.id),
  is_deleted: boolean("is_deleted").default(false).notNull(),
});