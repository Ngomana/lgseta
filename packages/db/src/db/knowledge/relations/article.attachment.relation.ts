import { relations } from "drizzle-orm";
import { kbArticles } from "../articles.table";
import { kbAttachments } from "../attachments.table";

export const kbAttachmentsRelations = relations(kbAttachments, ({ one }) => ({
  article: one(kbArticles, {
    fields: [kbAttachments.articleId],
    references: [kbArticles.id],
  }),
}));