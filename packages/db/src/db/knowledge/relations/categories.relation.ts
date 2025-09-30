import { relations } from "drizzle-orm";
import { kbArticleCategories } from "../article.categories.table";
import { kbCategories } from "../categories.table";

export const kbCategoriesRelations = relations(kbCategories, ({ many, one }) => ({
  articles: many(kbArticleCategories),
  children: many(kbCategories, { relationName: 'CategoryHierarchy' }),
  parent: one(kbCategories, { 
    fields: [kbCategories.parentId], 
    references: [kbCategories.id],
    relationName: 'CategoryHierarchy'
  }),
}));