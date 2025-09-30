
// =========================
// Ticket numbering

import { db, categoryTable } from "@athlon/db";
import { sql, eq } from "drizzle-orm";

// =========================
function pad3(n: number) {
  return String(n).padStart(3, "0");
}

export async function generateTicketNumberInTx(tx: typeof db, baseCategoryId: number) {
  // Atomic increment of last_ticket_number + fetch prefix
  const updated = await tx
    .update(categoryTable)
    .set({ last_ticket_number: sql`${categoryTable.last_ticket_number} + 1` })
    .where(eq(categoryTable.id, baseCategoryId))
    .returning({ last: categoryTable.last_ticket_number, prefix: categoryTable.prefix });

  const row = updated[0];
  if (!row) throw new Error("Failed to increment last_ticket_number");
  const prefix = row.prefix || "TKT"; // fallback
  return `${prefix}-${pad3(row.last)}`;
}
