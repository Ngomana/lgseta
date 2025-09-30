import {
  accountTable,
  categoryTable,
  db,
  priorityTable,
  statusTable,
  ticketTable,
} from "@athlon/db";
import { TRPCContext } from "../../../../trpc";
import { eq, desc, sql, } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { TRPCError } from "@trpc/server";
import { GetTicketDetails } from "@athlon/types";

export async function fetchAllTicketsService(ctx: TRPCContext): Promise<GetTicketDetails[]> {
  try {
    if (!ctx.user?.id) {
      throw new TRPCError({ code: "UNAUTHORIZED", message: "User not authenticated" });
    }

    console.log(`Fetching all tickets for admin user ID: ${ctx.user.id}`);

    // Proper SQL aliases for self-joins & optional relations
    const assigned = alias(accountTable, "assigned");
    const requestor = alias(accountTable, "requestor");
    const tickets = await db
      .select({
        id: ticketTable.id, // 👈 include id for UI
        ticketNumber: ticketTable.ticket_number, // 👈 UI-friendly name
        title: ticketTable.title,
        description: ticketTable.description,
        created_at: ticketTable.created_at,
        updated_at: ticketTable.updated_at,
        assigned_at: ticketTable.assigned_at,

        status: statusTable.title,
        priority: priorityTable.title,
        category: categoryTable.title,
        assigned: sql`${assigned.first_name} || ' ' || ${assigned.last_name}`.as("assigned"),
        requestor_name: sql`${requestor.first_name} || ' ' || ${requestor.last_name}`.as("requestor_name"),
      })
      .from(ticketTable)
      .where(eq(ticketTable.is_deleted, false))
      .leftJoin(statusTable, eq(statusTable.id, ticketTable.status_id))
      .innerJoin(priorityTable, eq(priorityTable.id, ticketTable.priority_id))
      .innerJoin(categoryTable, eq(categoryTable.id, ticketTable.category_id))         // 👈 subcategory may be null
      .leftJoin(assigned, eq(assigned.user_id, ticketTable.assigned_to))    // 👈 assignee may be null
      .leftJoin(requestor, eq(requestor.user_id, ticketTable.user_id))    // 👈 requestor may be null
      .orderBy(desc(ticketTable.created_at))
      .limit(50); // Limit to 50 tickets for performance

    if (!tickets?.length) {
      console.log("No tickets found");
    }

    console.log(`Fetched ${tickets.length} tickets for admin user ID: ${ctx.user.id}`);
    return tickets.map(ticket => ({
      ...ticket,
      title: ticket.title || '',
      created_at: ticket.created_at?.toISOString() || '',
      updated_at: ticket.updated_at?.toISOString() || '',
      assigned_at: ticket.assigned_at?.toISOString() || '',
      status: ticket.status || undefined,
      priority: ticket.priority || undefined,
      category: ticket.category || undefined,
      assigned_to: ticket.assigned ? ticket.assigned.toString() : undefined,
      requestor_name: ticket.requestor_name ? ticket.requestor_name.toString() : undefined,
    }));
  } catch (err) {
    console.error("fetchAllTickets failed:", err);
    // Always throw, don't return Error objects
    throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to fetch tickets" });
  }
} 
