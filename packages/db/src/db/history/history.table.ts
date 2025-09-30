import {
  serial,
  integer,
  text,
  timestamp,
  boolean,
  jsonb,
  pgTable,
} from "drizzle-orm/pg-core";
import { userTable } from "../users/user.table";

export const historyTable = pgTable("user_histories", {
  id: serial("id").primaryKey(),
  user_id: integer("user_id")
    .references(() => userTable.id, { onDelete: "cascade" })
    .notNull(),

  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  deviceInfo: jsonb("device_info"),
  location: jsonb("location"),

  loginAt: timestamp("login_at", { withTimezone: true }).defaultNow().notNull(),
  logoutAt: timestamp("logout_at", { withTimezone: true }),
  lastActiveAt: timestamp("last_active_at", { withTimezone: true }),

  isActive: boolean("is_active").default(true).notNull(),
  created_at: timestamp("created_at").defaultNow(),
  updated_at: timestamp("updated_at").defaultNow(),
});
