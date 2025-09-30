import { pgTable, bigserial, integer, text, timestamp, index, varchar } from "drizzle-orm/pg-core";

// Article Views/Analytics Table (optional for detailed tracking)
export const kbArticleViews = pgTable('kb_article_views', {
  id: bigserial('id', { mode: 'number' }).primaryKey(),
  articleId: integer('article_id').notNull(),
  userId: integer('user_id'), // can be null for anonymous views
  ipAddress: varchar('ip_address', { length: 45 }), // supports IPv6
  userAgent: text('user_agent'),
  viewedAt: timestamp('viewed_at').defaultNow().notNull(),
}, (table) => ({
  articleIdIdx: index().on(table.articleId),
  viewedAtIdx: index().on(table.viewedAt),
  userIdIdx: index().on(table.userId),
}));