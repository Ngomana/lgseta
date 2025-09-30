import { roleTable, userTable } from "@athlon/db";
import { TRPCError } from "@trpc/server";
import { and, eq } from "drizzle-orm";
import { db } from "@athlon/db";

export async function validateEmailUnique(email: string, excludeUserId?: number) {

    const whereCondition = excludeUserId
        ? and(eq(userTable.email, email), eq(userTable.id, excludeUserId))
        : eq(userTable.email, email);

    const existingUser = await db.select()
        .from(userTable)
        .where(whereCondition)
        .limit(1);

    if (existingUser.length > 0) {
        throw new TRPCError({
            code: "CONFLICT",
            message: "Email already in use",
        });
    }
}

export async function validateRoleExist(roleId: number,) {
    const existingRole = await db.select()
        .from(roleTable)
        .where(eq(roleTable.id, roleId))
        .limit(1);

    if (existingRole.length === 0) {
        throw new TRPCError({
            code: "BAD_REQUEST",
            message: "Invalid role ID",
        });
    }

    return existingRole[0];
}

export async function validateUserExist(userId: number) {
    const user = await db.select()
        .from(userTable)
        .where(eq(userTable.id, userId))
        .limit(1);

    if (user.length === 0) {
        throw new TRPCError({
            code: "NOT_FOUND",
            message: "User not found"
        });
    }

    return user[0];
}

