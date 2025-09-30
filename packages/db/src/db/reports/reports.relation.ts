import { relations } from "drizzle-orm";
import { reportTable } from "./reports.table";
import { userTable } from "../schema";

export const reportRelations = relations(reportTable, ({ one }) => ({
    generatedBy: one(userTable, {
        fields: [reportTable.generated_by],
        references: [userTable.id],
    }),
    createdBy: one(userTable, {
        fields: [reportTable.created_by],
        references: [userTable.id],
    }),
}));