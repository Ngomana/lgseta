import { pgTable,  integer, timestamp, primaryKey, index } from "drizzle-orm/pg-core";

// Article-Category Many-to-Many Relationship
export const kbArticleCategories = pgTable('kb_article_categories', {
  articleId: integer('article_id').notNull(),
  categoryId: integer('category_id').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  pk: primaryKey({ columns: [table.articleId, table.categoryId] }),
  articleIdIdx: index().on(table.articleId),
  categoryIdIdx: index().on(table.categoryId),
}));
