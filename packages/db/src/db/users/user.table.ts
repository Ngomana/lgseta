import { pgEnum, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { roleTable } from "../schema";

export const accountStatusEnum = pgEnum("account_status_enum", [
  "active",
  "inactive",
  "suspended",
  "pending",
]);

export const userTable = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  password: text("password").notNull(),
  role_id: serial("role_id").references(() => roleTable.id).notNull(),
  account_status: accountStatusEnum("account_status").notNull(),
  created_at: timestamp("created_at").defaultNow(),
  updated_at: timestamp("updated_at").defaultNow(),
});

export const insertUserTable = createInsertSchema(userTable);
