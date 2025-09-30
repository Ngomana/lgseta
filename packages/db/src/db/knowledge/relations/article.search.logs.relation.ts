import { relations } from "drizzle-orm";
import { userTable } from "../../schema";
import { kbSearchLogs } from "../search.logs.table";

export const kbSearchLogsRelations = relations(kbSearchLogs, ({ one }) => ({
  user: one(userTable, { fields: [kbSearchLogs.userId], references: [userTable.id] }),
}));