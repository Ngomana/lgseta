import { PostSoftwareDetails } from "@athlon/types";
import { TRPCContext } from "../../../../trpc";
import { db, softwareTable } from "@athlon/db";


export async function createSoftwareService(input: PostSoftwareDetails, ctx: TRPCContext) {
    // check if user is authenticated
    if (!ctx.user?.id) {
        throw new Error("User not authenticated");
    }

    const user = ctx.user;

    const { asset_id, title, publisher, category, version, installed, licensed_count, status, is_deleted = false } = input;

        const insertedSoftware = await db.transaction(async (tx) => {
            const software = await tx
                .insert(softwareTable)
                .values({
                    asset_id: asset_id,
                    title: title,
                    publisher: publisher,
                    category: category,
                    version: version,
                    installed: installed,
                    licensed_count: licensed_count,
                    status: status,
                    created_by: user.id,
                    updated_by: user.id,
                    is_deleted: is_deleted,
                })
                .returning();
            return software;
        });
    if (!insertedSoftware || insertedSoftware.length === 0) {
        throw new Error("Failed to create software");
    }

    const software = insertedSoftware[0];

    if (!software) {
        throw new Error("Failed to retrieve created software");
    }

    return {
        id: software.id,
        name: software.title,
        asset_id: software.asset_id,
        publisher: software.publisher ?? undefined,
        category: software.category ?? undefined,
        version: software.version ?? undefined,
        installed: software.installed,
        licensed_count: software.licensed_count,
        status: software.status,
        created_at: software.created_at ? software.created_at.toISOString() : new Date().toISOString(),
        updated_at: software.updated_at ? software.updated_at.toISOString() : new Date().toISOString(),
        created_by: software.created_by || undefined,
        updated_by: software.updated_by || undefined,
        is_deleted: software.is_deleted,
    };
}