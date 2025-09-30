import { relations } from "drizzle-orm";
import { kbArticleTags } from "../article.tags.table";
import { kbArticles } from "../articles.table";
import { kbTags } from "../tags.table";

export const kbArticleTagsRelations = relations(kbArticleTags, ({ one }) => ({
  article: one(kbArticles, {
    fields: [kbArticleTags.articleId],
    references: [kbArticles.id],
  }),
  tag: one(kbTags, {
    fields: [kbArticleTags.tagId],
    references: [kbTags.id],
  }),
}));