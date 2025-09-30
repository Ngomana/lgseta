import { pgTable,  integer, timestamp, primaryKey, index } from "drizzle-orm/pg-core";

// Article-Tag Many-to-Many Relationship
export const kbArticleTags = pgTable('kb_article_tags', {
  articleId: integer('article_id').notNull(),
  tagId: integer('tag_id').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  pk: primaryKey({ columns: [table.articleId, table.tagId] }),
  articleIdIdx: index().on(table.articleId),
  tagIdIdx: index().on(table.tagId),
}));