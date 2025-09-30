import { db } from "../client.drizzle";
import { roleTable, permissionTable, rolePermissionTable } from "../schema";

// ===== ROLE-PERMISSIONS SEEDER =====
export async function seedRolePermissions() {
  console.log('🌱 Seeding role-permission relationships...');

  // Define role permission mappings
  const ROLE_PERMISSIONS = {
    user: [
      "app:access_user",
      "tickets:view_own",
      "tickets:create",
      "tickets:update_own",
      "categories:view",
      "knowledge:view",
      "comments:add",
      "comments:view",
      "notifications:view",
      "notifications:manage",
      "chat:view",
      "chat:initiate"
    ],
    admin: [
      "app:access_admin",
      "app:access_user",
      "tickets:view_all",
      "tickets:create",
      "tickets:update_all",
      "tickets:assign",
      "tickets:close",
      "users:view",
      "users:create",
      "categories:view",
      "categories:create",
      "assets:view",
      "assets:create",
      "assets:update",
      "knowledge:view",
      "knowledge:create",
      "knowledge:update",
      "knowledge:publish",
      "comments:add",
      "comments:view",
      "comments:delete",
      "roles:view",
      "notifications:view",
      "notifications:manage",
      "sla:view",
      "chat:view",
      "chat:initiate",
      "chat:manage",
      "feedback:view",
      "feedback:respond",
      "reports:view_team",
      "reports:view_all"
    ],
    root: [
      "app:access_admin",
      "app:access_user",
      "tickets:view_all",
      "tickets:create",
      "tickets:update_all",
      "tickets:delete",
      "tickets:assign",
      "tickets:close",
      "users:view",
      "users:create",
      "users:update",
      "users:delete",
      "users:assign_roles",
      "categories:view",
      "categories:create",
      "categories:update",
      "categories:delete",
      "priorities:update_sla",
      "assets:view",
      "assets:create",
      "assets:update",
      "assets:delete",
      "knowledge:view",
      "knowledge:create",
      "knowledge:update",
      "knowledge:delete",
      "knowledge:publish",
      "knowledge:archive",
      "comments:add",
      "comments:view",
      "comments:delete",
      "roles:view",
      "roles:create",
      "roles:update",
      "roles:delete",
      "notifications:view",
      "notifications:manage",
      "sla:view",
      "sla:create",
      "sla:update",
      "sla:delete",
      "audit_logs:view",
      "integrations:view",
      "integrations:create",
      "integrations:update",
      "integrations:delete",
      "chat:view",
      "chat:initiate",
      "chat:manage",
      "feedback:view",
      "feedback:respond",
      "feedback:delete",
      "reports:view_own",
      "reports:view_team",
      "reports:view_all",
      "reports:export",
      "system:settings",
      "system:logs"
    ],
    dev: [
      "app:access_admin",
      "app:access_user",
      "tickets:view_all",
      "tickets:create",
      "tickets:update_all",
      "tickets:delete",
      "users:view",
      "users:create",
      "categories:view",
      "assets:view",
      "knowledge:view",
      "knowledge:create",
      "comments:add",
      "comments:view",
      "roles:view",
      "notifications:view",
      "sla:view",
      "audit_logs:view",
      "integrations:view",
      "chat:view",
      "feedback:view",
      "reports:view_all",
      "system:logs",
      "system:settings"
    ]
  };

  // Get all roles and permissions
  const roles = await db.select().from(roleTable);
  const permissions = await db.select().from(permissionTable);

  // Create permission lookup map
  const permissionMap = new Map(permissions.map(p => [p.name, p.id]));

  for (const role of roles) {
    const rolePermissions = ROLE_PERMISSIONS[role.role_type];

    if (!rolePermissions) {
      console.log(`⚠️ No permissions defined for role: ${role.role_type}`);
      continue;
    }

    for (const permissionName of rolePermissions) {
      const permissionId = permissionMap.get(permissionName);

      if (!permissionId) {
        console.log(`⚠️ Permission not found: ${permissionName}`);
        continue;
      }

      await db.insert(rolePermissionTable)
        .values({
          role_id: role.id,
          permission_id: permissionId
        })
        .onConflictDoNothing(); // Avoid duplicate entries

      console.log(`✅ Assigned '${permissionName}' to '${role.role_type}'`);
    }
  }
}