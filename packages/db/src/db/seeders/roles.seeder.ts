import { db } from "../client.drizzle";
import { roleTable } from "../schema";

export async function seedRoles() {
  console.log('🌱 Seeding roles...');

  const roles = [
    {
      role_type: 'root' as const,
    },
    {
      role_type: 'admin' as const,
    },
    {
      role_type: 'user' as const,
    },
    {
      role_type: 'dev' as const,
    }
  ];

  for (const role of roles) {
    await db.insert(roleTable)
      .values(role)
      .onConflictDoUpdate({
        target: roleTable.role_type,
        set: {
          updated_at: new Date()
        }
      });
    console.log(`✅ Role '${role.role_type}' seeded`);
  }
};