import { relations } from "drizzle-orm";
import { userTable } from "../users/user.table";
import { historyTable } from "./history.table";

export const historyRelation = relations(historyTable, ({ one }) => ({
  user: one(userTable, {
    fields: [historyTable.user_id],
    references: [userTable.id],
  }),
}));
