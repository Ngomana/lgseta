import { sql } from "drizzle-orm";
import {
  integer,
  pgEnum,
  pgTable,
  serial,
  timestamp,
  jsonb,
  uniqueIndex
} from "drizzle-orm/pg-core";

export const roleTypeEnum = pgEnum("role_type_enum", [
  "root",
  "admin",
  "user",
  "dev",
]);

export const roleTable = pgTable("roles", {
  id: serial("id").primaryKey(),
  role_type: roleTypeEnum("role_type").notNull(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
}, (t) => ({
  uqRoleType: uniqueIndex("uq_roles_role_type").on(t.role_type), // <<< REQUIRED for ON CONFLICT(role_type)
}));