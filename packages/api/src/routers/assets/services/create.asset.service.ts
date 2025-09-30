import { db, assetTable } from "@athlon/db";
import { TRPCContext } from "../../../trpc";
import { PostAssetDetails } from "@athlon/types";


export async function createAssetService(input: PostAssetDetails, ctx: TRPCContext) {
    // check if user is authenticated
    if (!ctx.user?.id) {
        throw new Error("User not authenticated");
    }

    const user = ctx.user;

    const { asset_tag, asset_type, make, model, serial_number, assigned_to, location, purchase_date, purchase_cost, warranty_expiry, status, created_at = new Date(), updated_at = new Date() } = input;

    const newAsset = await db.transaction(async (tx) => {
        const insertedAssets = await tx
            .insert(assetTable)
            .values({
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

                status: status || "Active",

                created_by: user.id,
                updated_by: user.id,
                created_at: created_at ? new Date(created_at) : new Date(),
                updated_at: updated_at ? new Date(updated_at) : new Date(),
            })
            .returning();

        if (insertedAssets.length === 0) {
            throw new Error("Failed to create asset");
        }

        return insertedAssets[0];
    });

    if (!newAsset) {
        throw new Error("Failed to create asset");
    }

    return {
        id: newAsset.id,
        asset_tag: newAsset.asset_tag ?? undefined,
        asset_type: newAsset.asset_type ?? undefined,
        make: newAsset.make ?? undefined,
        model: newAsset.model ?? undefined,
        serial_number: newAsset.serial_number ?? undefined,

        assigned_to: newAsset.assigned_to ?? undefined,
        location: newAsset.location ?? undefined,

        purchase_date: newAsset.purchase_date ?? undefined,
        purchase_cost: newAsset.purchase_cost ? parseFloat(newAsset.purchase_cost) : undefined,
        warranty_expiry: newAsset.warranty_expiry ?? undefined,

        status: newAsset.status ?? undefined,

        created_at: newAsset.created_at,
        updated_at: newAsset.updated_at,
        created_by: newAsset.created_by ?? undefined,
        updated_by: newAsset.updated_by ?? undefined,
        is_deleted: newAsset.is_deleted,
    };

}