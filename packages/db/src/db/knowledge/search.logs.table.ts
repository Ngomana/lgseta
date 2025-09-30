import { pgTable, bigserial, integer, timestamp, index, varchar } from "drizzle-orm/pg-core";

// Search Logs for Analytics
export const kbSearchLogs = pgTable('kb_search_logs', {
  id: bigserial('id', { mode: 'number' }).primaryKey(),
  query: varchar('query', { length: 255 }).notNull(),
  resultsCount: integer('results_count'),
  userId: integer('user_id'), // references users table
  searchedAt: timestamp('searched_at').defaultNow().notNull(),
}, (table) => ({
  queryIdx: index().on(table.query),
  searchedAtIdx: index().on(table.searchedAt),
  userIdIdx: index().on(table.userId),
}));