import { pgTable, bigserial, integer, timestamp, index, varchar } from "drizzle-orm/pg-core";

// File Attachments Table
export const kbAttachments = pgTable('kb_attachments', {
  id: bigserial('id', { mode: 'number' }).primaryKey(),
  articleId: integer('article_id').notNull(),
  filename: varchar('filename', { length: 255 }).notNull(),
  originalFilename: varchar('original_filename', { length: 255 }).notNull(),
  filePath: varchar('file_path', { length: 500 }).notNull(),
  fileSize: integer('file_size'),
  mimeType: varchar('mime_type', { length: 100 }),
  uploadedAt: timestamp('uploaded_at').defaultNow().notNull(),
}, (table) => ({
  articleIdIdx: index().on(table.articleId),
  uploadedAtIdx: index().on(table.uploadedAt),
}));