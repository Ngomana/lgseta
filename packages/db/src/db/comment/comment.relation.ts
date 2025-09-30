import { relations } from "drizzle-orm";
import { commentTable } from "./comment.table";
import { ticketTable, userTable } from "../schema";
import { attachmentsTable } from "../attachments/attachment.table";

//relationships with tickect table
export const commentRelations = relations(commentTable, ({ one, many }) => ({
  ticket: one(ticketTable, {
    fields: [commentTable.ticket_id],
    references: [ticketTable.id],
  }),
  user: one(userTable, {
    fields: [commentTable.user_id],
    references: [userTable.id],
  }),
  attachments: many(attachmentsTable),
}));