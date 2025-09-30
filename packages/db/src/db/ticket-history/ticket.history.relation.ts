import { ticketTable } from "../ticket/ticket.table";
import { userTable } from "../users/user.table";

export const ticketHistoryRelations = {
  ticket: {
    relation: "ManyToOne",
    model: () => ticketTable,
    fields: {
      ticket_id: "id",
    },
  },
  changedBy: {
    relation: "ManyToOne",
    model: () => userTable,
    fields: {
      changed_by: "id",
    },
  },
};
