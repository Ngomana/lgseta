import { relations } from "drizzle-orm";
import { kbArticleCategories } from "../article.categories.table";
import { kbArticleFeedback } from "../article.feedback";
import { kbArticleTags } from "../article.tags.table";
import { kbArticleViews } from "../article.view.table";
import { kbArticles } from "../articles.table";
import { kbAttachments } from "../attachments.table";
import { userTable } from "../../schema";

export const kbArticlesRelations = relations(kbArticles, ({ many, one }) => ({
  categories: many(kbArticleCategories),
  tags: many(kbArticleTags),
  attachments: many(kbAttachments),
  views: many(kbArticleViews),
  feedback: many(kbArticleFeedback),
  creator: one(userTable, { fields: [kbArticles.createdBy], references: [userTable.id] }),
  updater: one(userTable, { fields: [kbArticles.updatedBy], references: [userTable.id] }),
}));
