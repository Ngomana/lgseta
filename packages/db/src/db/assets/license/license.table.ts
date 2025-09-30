import { boolean, integer, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { assetTable } from "../asset.table";
import { softwareTable } from "../software/software.table";
import { userTable } from "../../users/user.table";

export const licenseTable = pgTable("licenses", {
  id: serial("id").primaryKey(),
  asset_id: integer("asset_id").references(() => assetTable.id).notNull(),
  software_id: integer("software_id").references(() => softwareTable.id).notNull(),
  name: text("name").notNull(),
  vendor: text("vendor").notNull(),
  type: varchar("type", { length: 255 }).notNull(),
  expiry_date: timestamp("expiry_date"),
  purchase_date: timestamp("purchase_date"),
  purchase_cost: integer("purchase_cost"),
  quantity: integer("quantity").default(1).notNull(),
  allocated_count: integer("allocated_count").default(0).notNull(),
  status: varchar("status", { length: 100 }).default("active").notNull(),
  created_at: timestamp("created_at").defaultNow(),
  updated_at: timestamp("updated_at").defaultNow(),
  updated_by: integer("updated_by").references(() => userTable.id),
  is_deleted: boolean("is_deleted").default(false).notNull(),
});