import { pgTable, pgEnum, boolean, decimal, integer, serial, timestamp, date,text } from "drizzle-orm/pg-core";
import { userTable } from "../schema";

export const assetTypeEnum = pgEnum("asset_type", [
    "Laptop",
    "Desktop",
    "Monitor",
    "Printer",
    "Server",
    "Network Device",
    "Office Equipment",
    "Other",
]);

export const assetStatusEnum = pgEnum("asset_status", [
    "Active",
    "Retired",
    "In Repair",
    "Lost",
    "Disposed",
]);

export const assetTable = pgTable("assets", {
  id: serial("id").primaryKey(),
  asset_tag: text("asset_tag").notNull().unique(),

  asset_type: assetTypeEnum("asset_type").notNull(),
  make: text("make"),
  model: text("model"),
  serial_number: text("serial_number").unique(),

  assigned_to: integer("assigned_to").references(() => userTable.id),
  location: text("location"),

  purchase_date: date("purchase_date"),
  purchase_cost: decimal("purchase_cost", { precision: 10, scale: 2 }),
  warranty_expiry: date("warranty_expiry"),
  
  status: assetStatusEnum("status").default("Active"),

  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
  created_by: integer("created_by").references(() => userTable.id).notNull(),
  updated_by: integer("updated_by").references(() => userTable.id).notNull(),
  is_deleted: boolean("is_deleted").default(false).notNull(),
});