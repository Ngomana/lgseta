import { db } from "../client.drizzle";
import { categoryTable } from "../schema";

// ===== CATEGORIES SEEDER =====
export async function seedCategories() {
  console.log("🌱 Seeding categories...");

  const SYSTEM_USER_ID = 1;

  // 12 flat categories with unique 3-letter prefixes
  const categories = [
    // Main ticket types
    {
      parent_id: 1,
      title: "Bug Report",
      prefix: "INC",
      description: "Software bugs, system errors, and technical incidents",
      level: 0,
      sort_order: 1,
      last_ticket_number: 0,
      is_active: true,
      created_by: SYSTEM_USER_ID,
    },
    {
      parent_id: 2,
      title: "Feature Request",
      prefix: "REQ",
      description: "Requests for new features, enhancements, and improvements",
      level: 0,
      sort_order: 2,
      last_ticket_number: 0,
      is_active: true,
      created_by: SYSTEM_USER_ID,
    },
    {
      parent_id: 3,
      title: "Technical Support",
      prefix: "SUP",
      description: "General technical support, how-to questions, and guidance",

      level: 0,
      sort_order: 3,
      last_ticket_number: 0,
      is_active: true,
      created_by: SYSTEM_USER_ID,
    },
    {
      parent_id: 4,
      title: "Change Request",
      prefix: "CHG",
      description: "System changes, configuration updates, and modifications",

      level: 0,
      sort_order: 4,
      last_ticket_number: 0,
      is_active: true,
      created_by: SYSTEM_USER_ID,
    },
    {
      parent_id: 5,
      title: "Asset Ticket",
      prefix: "AST",
      description: "Tickets auto-created from ManageEngine alert email parsing",

      level: 0,
      sort_order: 5,
      last_ticket_number: 0,
      is_active: true,
      created_by: SYSTEM_USER_ID,
    },
    // Specific categories
    {
      parent_id: null,
      title: "Account Management",
      prefix: "ACC",
      description: "User accounts, passwords, permissions, and access control",

      level: 0,
      sort_order: 6,
      last_ticket_number: 0,
      is_active: true,
      created_by: SYSTEM_USER_ID,
    },
    {
      title: "Email & Communication",
      prefix: "EML",
      description: "Email setup, configuration, and troubleshooting",
      parent_id: null,
      level: 0,
      sort_order: 7,
      last_ticket_number: 0,
      is_active: true,
      created_by: SYSTEM_USER_ID,
    },
    {
      title: "Network & Connectivity",
      prefix: "NET",
      description: "Network connectivity, VPN, Wi-Fi, and infrastructure",
      parent_id: null,
      level: 0,
      sort_order: 8,
      last_ticket_number: 0,
      is_active: true,
      created_by: SYSTEM_USER_ID,
    },
    {
      title: "Software & Applications",
      prefix: "SW",
      description: "Software installation, configuration, and issues",
      parent_id: null,
      level: 0,
      sort_order: 9,
      last_ticket_number: 0,
      is_active: true,
      created_by: SYSTEM_USER_ID,
    },
    {
      title: "Hardware & Equipment",
      prefix: "HW",
      description: "Computer hardware, peripherals, and equipment support",
      parent_id: null,
      level: 0,
      sort_order: 10,
      last_ticket_number: 0,
      is_active: true,
      created_by: SYSTEM_USER_ID,
    },
    {
      title: "Security & Access",
      prefix: "SEC",
      description: "Security policies, best practices, and incident response",
      parent_id: null,
      level: 0,
      sort_order: 11,
      last_ticket_number: 0,
      is_active: true,
      created_by: SYSTEM_USER_ID,
    },
    {
      title: "Other",
      prefix: "OTH",
      description: "General issues that don't fit other categories",
      parent_id: null,
      level: 0,
      sort_order: 12,
      last_ticket_number: 0,
      is_active: true,
      created_by: SYSTEM_USER_ID,
    },
  ];

  for (const category of categories) {
    const insertResult = await db
      .insert(categoryTable)
      .values(category)
      .onConflictDoNothing()
      .returning();

    if (insertResult.length > 0) {
      console.log(
        `✅ Category '${category.title}' (${category.prefix}) seeded`,
      );
    } else {
      console.log(
        `ℹ️ Category '${category.title}' (${category.prefix}) already exists`,
      );
    }
  }

  console.log("🎉 Categories seeding completed!");
}
