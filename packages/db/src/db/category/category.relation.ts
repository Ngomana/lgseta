import { relations } from "drizzle-orm";
import { categoryTable } from "./category.table";
import { ticketTable, userTable } from "../schema";

// Relations for categories
export const categoryRelations = relations(categoryTable, ({ one, many }) => ({
  createdBy: one(userTable, {
    fields: [categoryTable.created_by],
    references: [userTable.id],
  }),
  tickets: many(ticketTable),
}));