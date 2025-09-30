import { relations } from "drizzle-orm";
import { commentTable, ticketTable, userTable } from "../schema";
import { attachmentsTable } from "./attachment.table";

export const attachmentRelations = relations(attachmentsTable, ({ one }) => ({
  ticket: one(ticketTable, {
    fields: [attachmentsTable.ticket_id],
    references: [ticketTable.id],
  }),
  comment: one(commentTable, {
    fields: [attachmentsTable.comment_id],
    references: [commentTable.id],
  }),
  uploadedBy: one(userTable, {
    fields: [attachmentsTable.uploaded_by],
    references: [userTable.id],
  }),
}));