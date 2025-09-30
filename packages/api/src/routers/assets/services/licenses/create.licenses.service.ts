import { PostLicenseDetails } from "@athlon/types";
import { TRPCContext } from "../../../../trpc";
import { licenseTable, db } from "@athlon/db";


export async function createLicenseService(input: PostLicenseDetails, ctx: TRPCContext) {
    //checkk if user is authenticated
    if (!ctx.user?.id) {
        throw new Error("You must be logged in to create a license");
    }

    const { asset_id, software_id, name, vendor, type, expiry_date, purchase_date, purchase_cost, quantity, allocated_count, status, updated_by, is_deleted } = input;

    const user = ctx.user;

    const newLicense = await db.transaction(async (tx) => {
        const insertedLicenses = await tx
            .insert(licenseTable)
            .values({
                asset_id: asset_id,
                software_id: software_id,
                name: name,
                vendor: vendor,
                type: type,
                expiry_date: expiry_date ? new Date(expiry_date) : undefined,
                purchase_date: purchase_date ? new Date(purchase_date) : undefined,
                purchase_cost: purchase_cost,
                quantity: quantity,
                allocated_count: allocated_count,
                status: status || "active",
                updated_by: updated_by || user.id,
                is_deleted: is_deleted || false,
            })
            .returning();

        if (insertedLicenses.length === 0) {
            throw new Error("Failed to create license");
        }

        return insertedLicenses[0];
    });

    if (!newLicense) {
        throw new Error("Failed to create license");
    }

    return {
        id: newLicense.id,
        asset_id: newLicense.asset_id,
        software_id: newLicense.software_id,
        name: newLicense.name,
        vendor: newLicense.vendor,
        type: newLicense.type,
        expiry_date: newLicense.expiry_date ? newLicense.expiry_date.toISOString() : undefined,
        purchase_date: newLicense.purchase_date ? newLicense.purchase_date.toISOString() : undefined,
        purchase_cost: newLicense.purchase_cost,
        quantity: newLicense.quantity,
        allocated_count: newLicense.allocated_count,
        status: newLicense.status,
        created_at: newLicense.created_at ? newLicense.created_at.toISOString() : new Date().toISOString(),
        updated_at: newLicense.updated_at ? newLicense.updated_at.toISOString() : new Date().toISOString(),
        updated_by: newLicense.updated_by || undefined,
        is_deleted: newLicense.is_deleted,
    };
}