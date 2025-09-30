import { accountTable, assetTable, db } from "@athlon/db";
import { eq, desc, sql } from "drizzle-orm";
import { TRPCContext } from "../../../trpc";


export async function fetchAssetService(ctx: TRPCContext) {
    // check if user is authenticated
    if (!ctx.user?.id) {
        throw new Error("User not authenticated");
    }

    const asset = await db
    .select({
        id: assetTable.id,
        asset_tag: assetTable.asset_tag,
        asset_type: assetTable.asset_type,
        make: assetTable.make,
        model: assetTable.model,
        serial_number: assetTable.serial_number,
        assigned_to: sql`${accountTable.first_name} || ' ' || ${accountTable.last_name}`.as("assigned"),
        location: assetTable.location,
        purchase_date: assetTable.purchase_date,
        purchase_cost: assetTable.purchase_cost,
        warranty_expiry: assetTable.warranty_expiry,
        status: assetTable.status,
        created_at: assetTable.created_at,
        updated_at: assetTable.updated_at,
        created_by: assetTable.created_by,
        updated_by: assetTable.updated_by,
        is_deleted: assetTable.is_deleted,
    })
    .from(assetTable)
    .where(eq(assetTable.is_deleted, false))
    .innerJoin(accountTable, eq(accountTable.user_id, assetTable.assigned_to))
    .orderBy(desc(assetTable.id));

    if (!asset?.length) {
        throw new Error("No assets found");
    }

    return asset.map((asset) => ({
        id: asset.id,
        asset_tag: asset.asset_tag ?? undefined,
        asset_type: asset.asset_type ?? undefined,
        make: asset.make ?? undefined,
        model: asset.model ?? undefined,
        serial_number: asset.serial_number ?? undefined,
        assigned_to: asset.assigned_to ,
        location: asset.location ?? undefined,
        purchase_date: asset.purchase_date ? asset.purchase_date : undefined,
        purchase_cost: asset.purchase_cost ? parseFloat(asset.purchase_cost) : undefined,
        warranty_expiry: asset.warranty_expiry ? asset.warranty_expiry : undefined,
        status: asset.status ?? undefined,
        created_at: asset.created_at ? asset.created_at.toISOString() : new Date().toISOString(),
        updated_at: asset.updated_at ? asset.updated_at.toISOString() : new Date().toISOString(),
        created_by: asset.created_by ?? undefined,
        updated_by: asset.updated_by ?? undefined,
        is_deleted: asset.is_deleted ?? false,
    }));    
}