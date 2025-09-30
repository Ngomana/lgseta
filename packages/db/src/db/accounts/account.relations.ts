import { relations } from "drizzle-orm";
import { accountTable } from "./account.table";
import { userTable } from "../users/user.table";

export const accountRelations = relations(accountTable, ({ one }) => ({
  account: one(userTable, {
    fields: [accountTable.user_id],
    references: [userTable.id],
  }),
}));
