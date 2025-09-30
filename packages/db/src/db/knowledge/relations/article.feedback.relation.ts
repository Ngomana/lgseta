import { relations } from "drizzle-orm";
import { kbArticleFeedback } from "../article.feedback";
import { kbArticles } from "../articles.table";
import { userTable } from "../../schema";

export const kbArticleFeedbackRelations = relations(kbArticleFeedback, ({ one }) => ({
  article: one(kbArticles, {
    fields: [kbArticleFeedback.articleId],
    references: [kbArticles.id],
  }),
  user: one(userTable, { fields: [kbArticleFeedback.userId], references: [userTable.id] }),
}));