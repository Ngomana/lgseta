
import { db } from "../client.drizzle";
import { permissionTable } from "../schema";

// ===== PERMISSIONS SEEDER =====
export async function seedPermissions() {
  console.log('🌱 Seeding permissions...');

  const permissions = [
    // App Access permissions (NEW)
    { name: 'app:access_admin', module: 'app', action: 'access', scope: 'admin', description: 'Access to admin application' },
    { name: 'app:access_user', module: 'app', action: 'access', scope: 'user', description: 'Access to user application' },

    // Ticket permissions
    { name: 'tickets:view_own', module: 'tickets', action: 'view', scope: 'own', description: 'View own tickets' },
    { name: 'tickets:view_all', module: 'tickets', action: 'view', scope: 'all', description: 'View all tickets' },
    { name: 'tickets:create', module: 'tickets', action: 'create', scope: 'own', description: 'Create new tickets' },
    { name: 'tickets:update_own', module: 'tickets', action: 'update', scope: 'own', description: 'Update own tickets' },
    { name: 'tickets:update_all', module: 'tickets', action: 'update', scope: 'all', description: 'Update any ticket' },
    { name: 'tickets:delete', module: 'tickets', action: 'delete', scope: 'all', description: 'Delete tickets' },
    { name: 'tickets:assign', module: 'tickets', action: 'assign', scope: 'all', description: 'Assign tickets to users' },
    { name: 'tickets:close', module: 'tickets', action: 'close', scope: 'all', description: 'Close resolved tickets' },

    // User permissions
    { name: 'users:view', module: 'users', action: 'view', scope: 'all', description: 'View user accounts' },
    { name: 'users:create', module: 'users', action: 'create', scope: 'all', description: 'Create new users' },
    { name: 'users:update', module: 'users', action: 'update', scope: 'all', description: 'Update user accounts' },
    { name: 'users:delete', module: 'users', action: 'delete', scope: 'all', description: 'Delete user accounts' },
    { name: 'users:assign_roles', module: 'users', action: 'assign_roles', scope: 'all', description: 'Assign roles to users' },

    // Category permissions
    { name: 'categories:view', module: 'categories', action: 'view', scope: 'all', description: 'View ticket categories' },
    { name: 'categories:create', module: 'categories', action: 'create', scope: 'all', description: 'Create new categories' },
    { name: 'categories:update', module: 'categories', action: 'update', scope: 'all', description: 'Update categories' },
    { name: 'categories:delete', module: 'categories', action: 'delete', scope: 'all', description: 'Delete categories' },

    // Priority permissions
    { name: 'priorities:update_sla', module: 'priorities', action: 'update_sla', scope: 'all', description: 'Update SLA times for priorities' },

    // Reports permissions
    { name: 'reports:view_own', module: 'reports', action: 'view', scope: 'own', description: 'View own reports' },
    { name: 'reports:view_team', module: 'reports', action: 'view', scope: 'team', description: 'View team reports' },
    { name: 'reports:view_all', module: 'reports', action: 'view', scope: 'all', description: 'View all reports' },
    { name: 'reports:export', module: 'reports', action: 'export', scope: 'all', description: 'Export reports' },

    // Assets permissions
    { name: 'assets:view', module: 'assets', action: 'view', scope: 'all', description: 'View asset information' },
    { name: 'assets:create', module: 'assets', action: 'create', scope: 'all', description: 'Create new assets' },
    { name: 'assets:update', module: 'assets', action: 'update', scope: 'all', description: 'Update asset information' },
    { name: 'assets:delete', module: 'assets', action: 'delete', scope: 'all', description: 'Delete assets' },

    // Knowledge Base permissions
    { name: 'knowledge:view', module: 'knowledge', action: 'view', scope: 'all', description: 'View knowledge base articles' },
    { name: 'knowledge:create', module: 'knowledge', action: 'create', scope: 'all', description: 'Create knowledge base articles' },
    { name: 'knowledge:update', module: 'knowledge', action: 'update', scope: 'all', description: 'Update knowledge base articles' },
    { name: 'knowledge:delete', module: 'knowledge', action: 'delete', scope: 'all', description: 'Delete knowledge base articles' },
    { name: 'knowledge:publish', module: 'knowledge', action: 'publish', scope: 'all', description: 'Publish knowledge base articles' },
    { name: 'knowledge:archive', module: 'knowledge', action: 'archive', scope: 'all', description: 'Archive knowledge base articles' },

    // Comment permissions
    { name: 'comments:add', module: 'comments', action: 'add', scope: 'all', description: 'Add comments to tickets' },
    { name: 'comments:view', module: 'comments', action: 'view', scope: 'all', description: 'View comments on tickets' },
    { name: 'comments:delete', module: 'comments', action: 'delete', scope: 'all', description: 'Delete comments from tickets' },

    // Role permissions
    { name: 'roles:view', module: 'roles', action: 'view', scope: 'all', description: 'View roles and permissions' },
    { name: 'roles:create', module: 'roles', action: 'create', scope: 'all', description: 'Create new roles' },
    { name: 'roles:update', module: 'roles', action: 'update', scope: 'all', description: 'Update roles and permissions' },
    { name: 'roles:delete', module: 'roles', action: 'delete', scope: 'all', description: 'Delete roles' },

    // Notification permissions
    { name: 'notifications:view', module: 'notifications', action: 'view', scope: 'own', description: 'View own notifications' },
    { name: 'notifications:manage', module: 'notifications', action: 'manage', scope: 'own', description: 'Manage own notification settings' },

    // SLA permissions
    { name: 'sla:view', module: 'sla', action: 'view', scope: 'all', description: 'View SLA policies and reports' },
    { name: 'sla:create', module: 'sla', action: 'create', scope: 'all', description: 'Create new SLA policies' },
    { name: 'sla:update', module: 'sla', action: 'update', scope: 'all', description: 'Update SLA policies' },
    { name: 'sla:delete', module: 'sla', action: 'delete', scope: 'all', description: 'Delete SLA policies' },

    // Audit Log permissions
    { name: 'audit_logs:view', module: 'audit_logs', action: 'view', scope: 'all', description: 'View audit logs' },

    // Integration permissions
    { name: 'integrations:view', module: 'integrations', action: 'view', scope: 'all', description: 'View integrations' },
    { name: 'integrations:create', module: 'integrations', action: 'create', scope: 'all', description: 'Create new integrations' },
    { name: 'integrations:update', module: 'integrations', action: 'update', scope: 'all', description: 'Update integrations' },
    { name: 'integrations:delete', module: 'integrations', action: 'delete', scope: 'all', description: 'Delete integrations' },

    // Chat permissions
    { name: 'chat:view', module: 'chat', action: 'view', scope: 'all', description: 'View chat messages' },
    { name: 'chat:initiate', module: 'chat', action: 'initiate', scope: 'all', description: 'Initiate chat conversations' },
    { name: 'chat:manage', module: 'chat', action: 'manage', scope: 'all', description: 'Manage chat settings and history' },

    // Feedback permissions
    { name: 'feedback:view', module: 'feedback', action: 'view', scope: 'all', description: 'View user feedback' },
    { name: 'feedback:respond', module: 'feedback', action: 'respond', scope: 'all', description: 'Respond to user feedback' },
    { name: 'feedback:delete', module: 'feedback', action: 'delete', scope: 'all', description: 'Delete user feedback' },
    // System permissions
    { name: 'system:settings', module: 'system', action: 'settings', scope: 'all', description: 'Manage system settings' },
    { name: 'system:logs', module: 'system', action: 'logs', scope: 'all', description: 'View system logs' },
  ];

  for (const permission of permissions) {
    await db.insert(permissionTable)
      .values(permission)
      .onConflictDoUpdate({
        target: permissionTable.name,
        set: {
          module: permission.module,
          action: permission.action,
          scope: permission.scope,
          description: permission.description,
          updated_at: new Date()
        }
      });
    console.log(`✅ Permission '${permission.name}' seeded`);
  }
}