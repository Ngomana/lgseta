import { pgEnum, pgTable, bigserial, text, timestamp, integer, unique, index, varchar } from "drizzle-orm/pg-core";
import { userTable } from "../schema";

// Enums
export const articleStatusEnum = pgEnum('article_status', ['draft', 'published', 'archived']);

// Main Articles Table
export const kbArticles = pgTable('kb_articles', {
  id: bigserial('id', { mode: 'number' }).primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull(),
  content: text('content').notNull(),
  excerpt: text('excerpt'),
  status: articleStatusEnum('status').default('draft').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
  createdBy: integer('created_by').references(() => userTable.id), // references users table
  updatedBy: integer('updated_by').references(() => userTable.id), // references users table
  viewCount: integer('view_count').default(0).notNull(),
  helpfulVotes: integer('helpful_votes').default(0).notNull(),
  unhelpfulVotes: integer('unhelpful_votes').default(0).notNull(),
}, (table) => ({
  slugIdx: unique().on(table.slug),
  statusIdx: index().on(table.status),
  createdAtIdx: index().on(table.createdAt),
  slugUniqueIdx: index().on(table.slug),
}));