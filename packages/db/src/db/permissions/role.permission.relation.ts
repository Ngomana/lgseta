import { relations } from "drizzle-orm";
import { rolePermissionTable } from "./role.permission.table";
import { roleTable } from "../schema";
import { permissionTable } from "./permission.table";

export const rolePermissionRelations = relations(rolePermissionTable, ({ one }) => ({
  role: one(roleTable, {
    fields: [rolePermissionTable.role_id],
    references: [roleTable.id],
  }),
  permission: one(permissionTable, {
    fields: [rolePermissionTable.permission_id],
    references: [permissionTable.id],
  }),
}));