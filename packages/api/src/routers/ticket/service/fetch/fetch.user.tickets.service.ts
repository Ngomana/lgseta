import {
  accountTable,
  categoryTable,
  db,
  priorityTable,
  statusTable,
  ticketTable,
} from "@athlon/db";
import { TRPCContext } from "../../../../trpc";
import { eq, desc, sql, and, isNull } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { TRPCError } from "@trpc/server";
import { GetTicketDetails } from "@athlon/types";

export async function fetchTicketsByUserId(ctx: TRPCContext): Promise<GetTicketDetails[]> {
  try {
    if (!ctx.user?.id) {
      throw new TRPCError({ code: "UNAUTHORIZED", message: "User not authenticated" });
    }

    console.log(`Fetching tickets for user ID: ${ctx.user.id}`);

    // Proper SQL aliases for self-joins & optional relations
    const subcat = alias(categoryTable, "subcat");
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
        subcategory: subcat.title,
        assigned: sql`${accountTable.first_name} || ' ' || ${accountTable.last_name}`.as("assigned"),
      })
      .from(ticketTable)
      .where(and(eq(ticketTable.is_deleted, false), eq(ticketTable.user_id, ctx.user.id)))
      .leftJoin(statusTable, eq(statusTable.id, ticketTable.status_id))
      .innerJoin(priorityTable, eq(priorityTable.id, ticketTable.priority_id))
      .innerJoin(categoryTable, eq(categoryTable.id, ticketTable.category_id))    
      .leftJoin(accountTable, eq(accountTable.user_id, ticketTable.assigned_to))
      .leftJoin(subcat, and(isNull(subcat.parent_id), eq(subcat.id, ticketTable.category_id)))       
      .orderBy(desc(ticketTable.created_at));

    if (!tickets?.length) {
      console.log("No tickets found for the user");
    }

    console.log(`Fetched ${tickets.length} tickets for user ID: ${ctx.user.id}`);
    return tickets.map(ticket => ({
      ...ticket,
      title: ticket.title || '',
      created_at: ticket.created_at?.toISOString() || '',
      updated_at: ticket.updated_at?.toISOString() || '',
      assigned_at: ticket.assigned_at?.toISOString() || '',
      status: ticket.status || undefined,
      priority: ticket.priority || undefined,
      category: ticket.category || undefined,
      subcategory: ticket.subcategory || undefined,
      assigned_to: ticket.assigned ? ticket.assigned.toString() : undefined,
    }));
  } catch (err) {
    console.error("fetchTicketsByUserId failed:", err);
    // Always throw, don't return Error objects
    throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to fetch tickets" });
  }
}
