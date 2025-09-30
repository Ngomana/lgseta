import { db, licenseTable } from "@athlon/db";
import { TRPCContext } from "../../../../trpc";
import { eq, desc } from "drizzle-orm";


export async function fetchLicensesService(ctx: TRPCContext) {
    // check if user is authenticated
    if (!ctx.user?.id) {
        throw new Error("User not authenticated");
    }

    const licenses = await db
        .select({
            id: licenseTable.id,
            name: licenseTable.name,
            vendor: licenseTable.vendor,
            type: licenseTable.type,
            expiry_date: licenseTable.expiry_date,
            purchase_date: licenseTable.purchase_date,
            purchase_cost: licenseTable.purchase_cost,
            quantity: licenseTable.quantity,
            allocated_count: licenseTable.allocated_count,
            status: licenseTable.status,
            created_at: licenseTable.created_at,
        })
        .from(licenseTable)
        .where(eq(licenseTable.is_deleted, false))
        .orderBy(desc(licenseTable.id));

    if (!licenses?.length) {
        throw new Error("No licenses found");
    }

    return licenses.map((license) => ({
        id: license.id,
        name: license.name,
        vendor: license.vendor,
        type: license.type,
        expiry_date: license.expiry_date ? license.expiry_date.toISOString() : undefined,
        purchase_date: license.purchase_date ? license.purchase_date.toISOString() : undefined,
        purchase_cost: license.purchase_cost,
        quantity: license.quantity,
        allocated_count: license.allocated_count,
        status: license.status,
        created_at: license.created_at ? license.created_at.toISOString() : new Date().toISOString(),
    }));    
}