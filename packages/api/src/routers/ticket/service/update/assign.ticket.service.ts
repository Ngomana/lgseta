import { AssignTicketDetails, assignTicketDto } from "@athlon/types";
import { TRPCContext } from "../../../../trpc";
import { db, ticketTable } from "@athlon/db";
import { eq } from "drizzle-orm";


export async function assignTicketService(data: AssignTicketDetails, ctx: TRPCContext) {
    // safe-parse and validate input data here if needed
    const parsed = assignTicketDto.safeParse(data);

    if (!parsed.success) {
        return parsed.error; // early return on validation failure
    }

    const validData = parsed.data;

    // Implement the logic to assign the ticket here
    const assignedTicket = await db
        .update(ticketTable)
        .set({
            assigned_to: validData.assigned_to,
            assigned_by: ctx.user?.id,
            assigned_at: new Date(),
        })
        .where(eq(ticketTable.id, validData.id))
        .returning();

    if (!assignedTicket) {
        throw new Error("Ticket not found or you do not have permission to assign it");
    }

    return assignedTicket;

}