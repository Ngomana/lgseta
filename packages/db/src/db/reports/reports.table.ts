import { pgEnum, pgTable, jsonb, text, timestamp, integer, serial, varchar, boolean} from "drizzle-orm/pg-core";
import { userTable } from "../schema";

export const reportTypeEnum = pgEnum('report_type_enum', [
  'operational',
  'sla',
  'audit',
  'performance',
  'asset',
  'custom'
]);

export const scheduleTypeEnum = pgEnum('schedule_type_enum', [
  'manual',
  'daily',
  'weekly',
  'monthly',
  'quarterly'
]);

export const reportTable = pgTable('reports', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 150 }).notNull(),
  description: text('description'),
  report_type: reportTypeEnum('report_type').notNull(),
  query_config: jsonb('query_config'), // Report parameters/filters
  schedule_type: scheduleTypeEnum('schedule_type').default('manual'),
  schedule_config: jsonb('schedule_config'), // Cron-like schedule data
  last_generated: timestamp('last_generated'),
  generated_by: integer('generated_by').references(() => userTable.id),
  is_active: boolean('is_active').default(true),
  created_by: integer('created_by').references(() => userTable.id),
  created_at: timestamp('created_at').defaultNow(),
  updated_at: timestamp('updated_at').defaultNow()
});