import { db, ticketTable } from "@athlon/db";
import { classifyTicket } from "../../../../utils/openai/services/classify.ticket";
import { CreateTicketWithAIInput, CreateTicketWithAIResult } from "@athlon/types";
import { loadLookups } from "../../../../utils/openai/services/lookups";
import { generateTicketNumberInTx } from "../ticket.number.service";
import { TRPCContext } from "../../../../trpc";

export async function createUserTicketService(input: CreateTicketWithAIInput, ctx: TRPCContext): Promise<CreateTicketWithAIResult> {
  try {

    if (!ctx.user?.id) {
      throw new Error("User not authenticated");
    }

    const user = ctx.user;

    const { description, createdAt = new Date(), updatedAt = new Date() } = input;

    const [ai, lookups] = await Promise.all([classifyTicket(description), loadLookups()]);

    // Resolve Open status ID
    const openStatus = lookups.statusesByTitle.get("Open");
    if (!openStatus) throw new Error('Status "Open" not found');

    // Resolve priority ID
    const pri = lookups.prioritiesByTitle.get(ai.priority_title);
    if (!pri) throw new Error(`Priority not found: ${ai.priority_title}`);

    // Resolve base category (IDs 1–5 in your seed; level===0 for now)
    const baseCat = lookups.categoriesByTitle.get(ai.base_category_title);
    if (!baseCat) {
      throw new Error(`Base category not found/invalid level: ${ai.base_category_title}`);
    }

    // Resolve subcategory (IDs 6–12 in your seed; level===0 in your seed—adjust later if you set subs to level=1)
    const subCat = lookups.categoriesByTitle.get(ai.subcategory_title);
    if (!subCat /* || subCat.level !== 0 */) {
      throw new Error(`Subcategory not found: ${ai.subcategory_title}`);
    }

    // Auto-assign placeholder (replace with queue/skills-based routing later)
    // Randomise the assigned to user id for testing: id 1, 3, 5 and "0" (for unassigned)
    const possibleAssignees = [1, 3, 5];
    const assignedToUserId = possibleAssignees[Math.floor(Math.random() * possibleAssignees.length)];
    const assignedByUserId = 1;

    const inserted = await db.transaction(async (tx) => {
      const ticketNumber = await generateTicketNumberInTx(tx, baseCat.id);

      const [row] = await tx
        .insert(ticketTable)
        .values({
          user_id: user.id,
          status_id: openStatus.id,
          priority_id: pri.id,
          category_id: subCat.id, // base category (1–5)
          assigned_to: assignedToUserId,
          assigned_by: assignedByUserId,
          ticket_number: ticketNumber, // e.g. AST-001
          title: ai.title,
          description,
          created_at: createdAt,
          updated_at: updatedAt,
        })
        .returning({
          ticketId: ticketTable.id,
          ticketNumber: ticketTable.ticket_number,
        });

      return row;
    });

    if (!inserted || !inserted.ticketId || !inserted.ticketNumber) {
      throw new Error("Failed to create ticket: missing required fields");
    }

    return { 
      ticketId: inserted.ticketId, 
      ticketNumber: inserted.ticketNumber, 
      ai 
    };

  } catch (error) {
    console.error("Error inserting ticket:", error);
    throw new Error("Error inserting ticket");
  }
}
