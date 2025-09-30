import { relations } from "drizzle-orm";
import { userTable } from "./user.table";
import { accountTable } from "../accounts/account.table";
import { roleTable } from "../roles/roles.table";
import { historyTable } from "../history/history.table";

export const userRelations = relations(userTable, ({ one, many }) => ({
  account: one(accountTable),
  role: one(roleTable, {
    fields: [userTable.role_id],
    references: [roleTable.id],
  }),
  histories: many(historyTable),
}));
