import { relations } from "drizzle-orm";
import { kbArticleCategories } from "../article.categories.table";
import { kbArticles } from "../articles.table";
import { kbCategories } from "../categories.table";

export const kbArticleCategoriesRelations = relations(kbArticleCategories, ({ one }) => ({
  article: one(kbArticles, {
    fields: [kbArticleCategories.articleId],
    references: [kbArticles.id],
  }),
  category: one(kbCategories, {
    fields: [kbArticleCategories.categoryId],
    references: [kbCategories.id],
  }),
}));
