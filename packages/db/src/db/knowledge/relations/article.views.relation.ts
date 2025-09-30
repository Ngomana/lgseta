import { relations } from "drizzle-orm";
import { kbArticleViews } from "../article.view.table";
import { kbArticles } from "../articles.table";
import { userTable } from "../../schema";

export const kbArticleViewsRelations = relations(kbArticleViews, ({ one }) => ({
  article: one(kbArticles, {
    fields: [kbArticleViews.articleId],
    references: [kbArticles.id],
  }),
  user: one(userTable, { fields: [kbArticleViews.userId], references: [userTable.id] }),
}));