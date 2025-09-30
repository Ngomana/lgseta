import { pgTable, bigserial, varchar, timestamp, unique } from "drizzle-orm/pg-core";

// Tags Table
export const kbTags = pgTable('kb_tags', {
  id: bigserial('id', { mode: 'number' }).primaryKey(),
  name: varchar('name', { length: 50 }).notNull(),
  color: varchar('color', { length: 7 }), // hex color code
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  nameIdx: unique().on(table.name),
}));
