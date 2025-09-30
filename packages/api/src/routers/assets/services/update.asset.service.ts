import { db, assetTable } from "@athlon/db";
import { eq } from "drizzle-orm";
import { TRPCContext } from "../../../trpc";
import { UpdateAssetDetails } from "@athlon/types";


export async function updateAssetService(input: UpdateAssetDetails, ctx: TRPCContext) {
    // Input validation
    const { id, asset_tag, asset_type, make, model, serial_number, assigned_to, location, purchase_date, purchase_cost, warranty_expiry, status, updated_at } = input;

    //check if user is authenticated
    if (!ctx.user?.id) {
        throw new Error("User not authenticated");
    }

    //safeuser
    const safeUser = ctx.user;

    const updatedAsset = await db
        .update(assetTable)
        .set({
            asset_tag: asset_tag,
            asset_type: asset_type,
            make: make,
            model: model,
            serial_number: serial_number,

            assigned_to: assigned_to,
            location: location,

            purchase_date: purchase_date,
            purchase_cost: purchase_cost?.toString(),
            warranty_expiry: warranty_expiry,
            
            status: status,

            updated_by: safeUser.id,
            updated_at: updated_at ? new Date(updated_at) : new Date(),
        })
        .where(eq(assetTable.id, id))
        .returning();

    if (!updatedAsset || updatedAsset.length === 0) {
        throw new Error("Asset not found or you do not have permission to update it");
    };

    const asset = updatedAsset[0];
    if (!asset) {
        throw new Error("Asset not found or you do not have permission to update it");
    }

    return {
        id: asset.id,
        asset_tag: asset.asset_tag ?? undefined,
        asset_type: asset.asset_type ?? undefined,
        make: asset.make ?? undefined,
        model: asset.model ?? undefined,
        serial_number: asset.serial_number ?? undefined,

        assigned_to: asset.assigned_to ?? undefined,
        location: asset.location ?? undefined,

        purchase_date: asset.purchase_date ?? undefined,
        purchase_cost: asset.purchase_cost ? parseFloat(asset.purchase_cost) : undefined,
        warranty_expiry: asset.warranty_expiry ?? undefined,

        status: asset.status ?? undefined,

        created_at: asset.created_at ?? undefined,
        updated_at: asset.updated_at ?? undefined,
        created_by: asset.created_by ?? undefined,
        updated_by: asset.updated_by ?? undefined,
        is_deleted: asset.is_deleted ?? undefined,
    };
}