import { pgEnum, pgTable, integer, text, timestamp, serial, varchar, boolean } from "drizzle-orm/pg-core";
import { userTable } from "../schema";


export const notificationTypeEnum = pgEnum('notification_type_enum', [
  'ticket_assigned',
  'ticket_updated',
  'ticket_resolved',
  'comment_added',
  'system_alert',
  'asset_alert',
  'sla_breach',
  'report_ready'
]);

export const notificationPriorityEnum = pgEnum('notification_priority_enum', [
  'low',
  'normal',
  'high',
  'urgent'
]);

export const notificationTable = pgTable('notifications', {
  id: serial('id').primaryKey(),
  user_id: integer('user_id').references(() => userTable.id, { onDelete: 'cascade' }).notNull(),
  type: notificationTypeEnum('type').notNull(),
  title: varchar('title', { length: 200 }).notNull(),
  message: text('message').notNull(),
  related_entity_type: varchar('related_entity_type', { length: 50 }), // 'ticket', 'asset', 'user'
  related_entity_id: integer('related_entity_id'),
  priority: notificationPriorityEnum('priority').default('normal'),
  is_read: boolean('is_read').default(false),
  is_dismissed: boolean('is_dismissed').default(false),
  read_at: timestamp('read_at'),
  action_url: varchar('action_url', { length: 500 }),
  created_at: timestamp('created_at').defaultNow(),
  expires_at: timestamp('expires_at')
});