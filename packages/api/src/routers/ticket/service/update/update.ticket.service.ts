import { db, ticketTable } from "@athlon/db";
import { UpdateTicketDetails, UpdateTicketStatus } from "@athlon/types";
import { eq } from "drizzle-orm";
import { TRPCContext } from "../../../../trpc";

export async function updateTicketService(input: UpdateTicketDetails, ctx: TRPCContext): Promise<UpdateTicketDetails> {
  // Input validation
  const { status_id, priority_id, assigned_to, title, description, solution_details, solution_type, notes, is_deleted, updated_by, updated_at = new Date() } = input;

  //check if user is authenticated
  if (!ctx.user?.id) {
    throw new Error("User not authenticated");
  }

  //safeuser
  const safeUser = ctx.user;

  const updatedTicket = await db
    .update(ticketTable)
    .set({
      status_id: status_id,
      priority_id: priority_id,
      assigned_to: assigned_to,
      title: title,
      description: description,
      solution_details: solution_details,
      solution_type: solution_type,
      notes: notes,
      is_deleted: is_deleted,
      updated_by: updated_by,
      updated_at: updated_at,
    })
    .where(eq(ticketTable.assigned_to, safeUser.id))
    .returning();

  if (!updatedTicket || updatedTicket.length === 0) {
    throw new Error("Ticket not found or you do not have permission to update it");
  };

  const ticket = updatedTicket[0];
  if (!ticket) {
    throw new Error("Ticket not found or you do not have permission to update it");
  }

  return {
    id: ticket.id,
    status_id: ticket.status_id ?? undefined,
    priority_id: ticket.priority_id ?? undefined,
    assigned_to: ticket.assigned_to ?? undefined,
    title: ticket.title ?? undefined,
    description: ticket.description ?? undefined,
    solution_details: ticket.solution_details ?? undefined,
    solution_type: ticket.solution_type ?? undefined,
    notes: ticket.notes ?? undefined,
    is_deleted: ticket.is_deleted ?? undefined,
    updated_by: ticket.updated_by ?? undefined,
    updated_at: updated_at,
  };

}

// =========================
// updateTicketStatusService
// =========================
export async function updateTicketStatusService(input: UpdateTicketStatus, ctx: TRPCContext) {
  // Input validation
  const { status_id, solution_type, solution_details, updated_at = new Date() } = input;

  //check if user is authenticated
  if (!ctx.user?.id) {
    throw new Error("User not authenticated");
  }

  //safeuser
  const safeUser = ctx.user;

  const updatedTicketStatus = await db
    .update(ticketTable)
    .set({
      status_id: status_id,
      solution_type: solution_type || null,
      solution_details: solution_details || null,
      updated_at: updated_at,
      updated_by: ctx.user?.id || null,
    })
    .where(eq(ticketTable.id, input.id))
    .returning();

  if (!updatedTicketStatus) {
    throw new Error("Ticket not found or you do not have permission to update it");
  }

  return updatedTicketStatus;
}
