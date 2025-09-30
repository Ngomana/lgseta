import { pgTable, integer, timestamp, uniqueIndex, serial } from "drizzle-orm/pg-core";
import { roleTable } from "../schema";
import { permissionTable } from "./permission.table";

export const rolePermissionTable = pgTable('role_permissions', {
  id: serial('id').primaryKey(),
  role_id: integer('role_id').references(() => roleTable.id, { onDelete: 'cascade' }).notNull(),
  permission_id: integer('permission_id').references(() => permissionTable.id, { onDelete: 'cascade' }).notNull(),
  created_at: timestamp('created_at').defaultNow()
}, (table) => ({
  uniqueRolePermission: uniqueIndex('unique_role_permission').on(table.role_id, table.permission_id),
}));