import { relations } from "drizzle-orm";
import { kbArticleTags } from "../article.tags.table";
import { kbTags } from "../tags.table";

export const kbTagsRelations = relations(kbTags, ({ many }) => ({
  articles: many(kbArticleTags),
}));