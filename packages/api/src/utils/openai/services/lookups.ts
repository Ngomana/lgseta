import { db, priorityTable, statusTable, categoryTable } from "@athlon/db";
// =========================
// loadLookups
// =========================
export async function loadLookups() {
    const [priorities, statuses, categories] = await Promise.all([
        db.select({ id: priorityTable.id, title: priorityTable.title }).from(priorityTable),
        db.select({ id: statusTable.id, title: statusTable.title }).from(statusTable),
        db.select({
            id: categoryTable.id,
            title: categoryTable.title,
            prefix: categoryTable.prefix,
        }).from(categoryTable),
    ]);

    return {
        prioritiesByTitle: new Map(priorities.map((p) => [p.title, { id: p.id }])),
        statusesByTitle: new Map(statuses.map((s) => [s.title, { id: s.id }])),
        categoriesByTitle: new Map(
            categories.map((c) => [c.title, { id: c.id, prefix: c.prefix ?? ""}])
        ),
    } as const;
}
