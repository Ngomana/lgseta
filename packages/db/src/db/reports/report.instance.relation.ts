import { relations } from "drizzle-orm";
import { userTable } from "../schema";
import { reportInstanceTable } from "./report.instance.table";
import { reportTable } from "./reports.table";

export const reportInstanceRelations = relations(reportInstanceTable, ({ one }) => ({
  report: one(reportTable, {
    fields: [reportInstanceTable.report_id],
    references: [reportTable.id],
  }),
  generatedBy: one(userTable, {
    fields: [reportInstanceTable.generated_by],
    references: [userTable.id],
  }),
}));