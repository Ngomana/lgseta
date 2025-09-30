import { relations } from "drizzle-orm";
import { ticketTable } from "./ticket.table";
import { categoryTable, commentTable, priorityTable, statusTable, userTable } from "../schema";
import { attachmentsTable } from "../attachments/attachment.table";

export const ticketRelations = relations(ticketTable, ({ one, many }) => ({
  user: one(userTable, {
    fields: [ticketTable.user_id],
    references: [userTable.id],
  }),
  assignedTo: one(userTable, {
    fields: [ticketTable.assigned_to],
    references: [userTable.id],
  }),
  status: one(statusTable, {
    fields: [ticketTable.status_id],
    references: [statusTable.id],
  }),
  priority: one(priorityTable, {
    fields: [ticketTable.priority_id],
    references: [priorityTable.id],
  }),
  category: one(categoryTable, {
    fields: [ticketTable.category_id],
    references: [categoryTable.id],
  }),
  // comments relationship
  attachments: many(attachmentsTable),
  comments: many(commentTable),
}));
