import { pgTable, serial, varchar, text, timestamp, boolean } from "drizzle-orm/pg-core";

export const permissionTable = pgTable('permissions', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull().unique(), // e.g., 'tickets:view_own'
  module: varchar('module', { length: 50 }).notNull(), // e.g., 'tickets', 'users', 'assets'
  action: varchar('action', { length: 50 }).notNull(), // e.g., 'view', 'create', 'update', 'delete'
  scope: varchar('scope', { length: 20 }).default('own'), // 'own', 'all', 'assigned'
  description: text('description'),
  is_active: boolean('is_active').default(true),
  created_at: timestamp('created_at').defaultNow(),
  updated_at: timestamp('updated_at').defaultNow()
});