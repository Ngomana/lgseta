import { db } from "../client.drizzle";
import { statusTable } from "../schema";

export async function seedStatuses() {
  console.log('🌱 Seeding statuses...');

  const statuses = [
    {
      title: 'Open' as const,
      description: 'New ticket that hasn\'t been assigned or started',
      color: '#3b82f6',
      is_default: true,
      disabled: false,
      sort_order: 1,
    },
    {
      title: 'In Progress' as const,
      description: 'Ticket is currently being worked on by an agent',
      color: '#f59e0b',
      is_default: false,
      disabled: false,
      sort_order: 2,
    },
    {
      title: 'Pending' as const,
      description: 'Waiting for customer response or external dependency',
      color: '#8b5cf6',
      is_default: false,
      disabled: false,
      sort_order: 3,
    },
    {
        title: 'Resolved' as const,
        description: 'Ticket has been resolved but not yet closed',
        color: '#10b981',
        is_default: false,
        disabled: false,
        sort_order: 4,
    },
    {
      title: 'Closed' as const,
      description: 'Ticket is completed and closed',
      color: '#6b7280',
      is_default: false,
      disabled: false,
      sort_order: 4,
    },
    {
      title: 'Overdue' as const,
      description: 'Ticket has exceeded its SLA deadline',
      color: '#dc2626',
      is_default: false,
      disabled: false,
      sort_order: 5,
    }
  ];

  for (const status of statuses) {
    await db.insert(statusTable)
      .values(status)
      .onConflictDoUpdate({
        target: statusTable.title,
        set: {
          description: status.description,
          color: status.color,
          is_default: status.is_default,
          disabled: status.disabled,
          sort_order: status.sort_order
        }
      });
    console.log(`✅ Status '${status.title}' seeded`);
  }
};