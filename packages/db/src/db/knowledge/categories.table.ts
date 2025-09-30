import { pgTable, bigserial, text, integer, timestamp, unique, index, boolean, varchar } from "drizzle-orm/pg-core";

// Categories Table
export const kbCategories = pgTable('kb_categories', {
  id: bigserial('id', { mode: 'number' }).primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  slug: varchar('slug', { length: 100 }).notNull(),
  description: text('description'),
  parentId: integer('parent_id'), // self-reference for hierarchical categories
  sortOrder: integer('sort_order').default(0).notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  slugIdx: unique().on(table.slug),
  parentIdIdx: index().on(table.parentId),
  isActiveIdx: index().on(table.isActive),
}));