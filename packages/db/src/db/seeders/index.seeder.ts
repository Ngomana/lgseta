import { seedCategories } from "./category.seeder";
import { seedKnowledgeBase } from "./knowledge-base.seeder";
import { seedPermissions } from "./permissions.seeder";
import { seedPriorities } from "./priority.seeder";
import { seedRolePermissions } from "./role.permission.seeder";
import { seedRoles } from "./roles.seeder";
import { seedStatuses } from "./status.seeder";
import { seedAccounts, seedUsers } from "./user.seeder";

// ===== MAIN SEEDER FUNCTION =====
export async function seedDatabase() {
  try {
    console.log("🌱 Starting database seeding...\n");
    // Seed in proper order (dependencies matter)
    await seedRoles();
    console.log();

    await seedPermissions();
    console.log();

    await seedRolePermissions();
    console.log();

    await seedUsers();
    console.log();

    await seedAccounts();
    console.log();

    await seedPriorities();
    console.log();

    await seedStatuses();
    console.log();

    await seedCategories();
    console.log();

    await seedKnowledgeBase();
    console.log();

    console.log("🎉 Database seeding completed successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}
