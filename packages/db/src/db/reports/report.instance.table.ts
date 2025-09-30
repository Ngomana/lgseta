import { pgEnum, pgTable, integer, text, timestamp, serial, varchar } from "drizzle-orm/pg-core";
import { userTable } from "../schema";
import { reportTable } from "./reports.table";

export const reportStatusEnum = pgEnum('report_status_enum', [
  'generating',
  'completed',
  'failed',
  'expired'
]);

export const reportInstanceTable = pgTable('report_instances', {
  id: serial('id').primaryKey(),
  report_id: integer('report_id').references(() => reportTable.id, { onDelete: 'cascade' }).notNull(),
  file_path: varchar('file_path', { length: 500 }),
  file_size: integer('file_size'),
  status: reportStatusEnum('status').default('generating'),
  error_message: text('error_message'),
  generated_by: integer('generated_by').references(() => userTable.id),
  generated_at: timestamp('generated_at').defaultNow(),
  expires_at: timestamp('expires_at')
});