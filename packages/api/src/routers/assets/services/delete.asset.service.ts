import { assetTable, db } from "@athlon/db";
import { eq } from "drizzle-orm";
import { TRPCContext } from "../../../trpc";


export async function softDeleteAssetService(ctx: TRPCContext) {
    // check if user is authenticated
    if (!ctx.user?.id) {
        throw new Error("User not authenticated");
    }
}