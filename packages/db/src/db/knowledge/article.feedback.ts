import { pgTable, bigserial,  integer, text, timestamp, index, unique, boolean} from "drizzle-orm/pg-core";

// Article Feedback/Votes Table
export const kbArticleFeedback = pgTable('kb_article_feedback', {
  id: bigserial('id', { mode: 'number' }).primaryKey(),
  articleId: integer('article_id').notNull(),
  userId: integer('user_id'), // can be null for anonymous feedback
  isHelpful: boolean('is_helpful').notNull(), // true for helpful, false for not helpful
  comment: text('comment'), // optional feedback comment
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  articleIdIdx: index().on(table.articleId),
  userIdIdx: index().on(table.userId),
  createdAtIdx: index().on(table.createdAt),
  // Unique constraint to prevent multiple votes from same user on same article
  uniqueUserArticle: unique().on(table.articleId, table.userId),
}));