import { db } from "../client.drizzle";
import { priorityTable } from "../schema";

// ===== PRIORITIES SEEDER =====
export async function seedPriorities() {
  console.log('🌱 Seeding priorities...');

  const priorities = [
    {
      title: 'Urgent' as const,
      description: 'System down, critical functionality unavailable, security breach',
      response_time: 15,
      response_unit: 'Minutes' as const,
      resolution_time: 4,
      resolution_unit: 'Hours' as const,
      color: '#dc2626',
      sort_order: 1,
    },
    {
      title: 'High' as const,
      description: 'Major functionality impaired, significant business impact',
      response_time: 1,
      response_unit: 'Hours' as const,
      resolution_time: 8,
      resolution_unit: 'Hours' as const,
      color: '#ea580c',
      sort_order: 2,
    },
    {
      title: 'Medium' as const,
      description: 'Minor functionality issues, workaround available',
      response_time: 4,
      response_unit: 'Hours' as const,
      resolution_time: 2,
      resolution_unit: 'Days' as const,
      color: '#ca8a04',
      sort_order: 3,
    },
    {
      title: 'Low' as const,
      description: 'Minor issues, feature requests, general questions',
      response_time: 8,
      response_unit: 'Hours' as const,
      resolution_time: 5,
      resolution_unit: 'Days' as const,
      color: '#16a34a',
      sort_order: 4,
    }
  ];

  for (const priority of priorities) {
    await db.insert(priorityTable)
      .values(priority)
      .onConflictDoUpdate({
        target: priorityTable.title,
        set: {
          description: priority.description,
          response_time: priority.response_time,
          response_unit: priority.response_unit,
          resolution_time: priority.resolution_time,
          resolution_unit: priority.resolution_unit,
          color: priority.color,
          sort_order: priority.sort_order,
          updated_at: new Date()
        }
      });
    console.log(`✅ Priority '${priority.title}' seeded`);
  }
};