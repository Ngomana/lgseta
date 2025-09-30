import { permissionTable, rolePermissionTable, db, userTable, roleTable } from "@athlon/db";
import { TRPCError } from "@trpc/server";
import { eq } from "drizzle-orm";

export interface AuthenticatedUser {
    id: number;
    email: string;
    role_id: number;
    permissions: string[];
}

// ===== PERMISSION CHECKING FUNCTIONS =====

export function checkCreatePermission(user: AuthenticatedUser) {
    if (!user.permissions.includes("users:create")) {
        throw new TRPCError({
            code: "FORBIDDEN",
            message: "You don't have permission to create users"
        });
    }
}

export function checkViewPermission(user: AuthenticatedUser, targetUserId?: number) {
    const canViewAll = user.permissions.includes("users:view");
    const isOwnProfile = targetUserId ? user.id === targetUserId : false;

    if (!canViewAll && !isOwnProfile) {
        throw new TRPCError({
            code: "FORBIDDEN",
            message: "You don't have permission to view this user"
        });
    }

    return { canViewAll, isOwnProfile };
}

export function checkUpdatePermission(user: AuthenticatedUser, targetUserId: number) {
    const canUpdateAll = user.permissions.includes("users:update");
    const isOwnProfile = user.id === targetUserId;

    if (!canUpdateAll && !isOwnProfile) {
        throw new TRPCError({
            code: "FORBIDDEN",
            message: "You don't have permission to update this user"
        });
    }

    return { canUpdateAll, isOwnProfile };
}

export function checkRoleAssignmentPermission(user: AuthenticatedUser) {
    if (!user.permissions.includes("users:assign_roles")) {
        throw new TRPCError({
            code: "FORBIDDEN",
            message: "You don't have permission to change user roles"
        });
    }
}

export function checkDeletePermission(user: AuthenticatedUser, targetUserId: number) {
    if (!user.permissions.includes("users:delete")) {
        throw new TRPCError({
            code: "FORBIDDEN",
            message: "You don't have permission to disable users"
        });
    }

    // Prevent self-deletion
    if (user.id === targetUserId) {
        throw new TRPCError({
            code: "BAD_REQUEST",
            message: "You cannot delete your own account"
        });
    }
}

// Check if user has login permission to admin app 
export function checkAdminAppPermission(user: AuthenticatedUser) {
    if (!user.permissions.includes("app:access_admin")) {
        throw new TRPCError({
            code: "FORBIDDEN",
            message: "You don't have permission to access the admin application"
        });
    }
}

// Check if user has login permission to user app
export function checkUserAppPermission(user: AuthenticatedUser) {
    if (!user.permissions.includes("app:access_user")) {
        throw new TRPCError({
            code: "FORBIDDEN",
            message: "You don't have permission to access the user application"
        });
    }
}

// adding a comment
export function checkAddCommentPermission(user: AuthenticatedUser) {
    if (!user.permissions.includes("comments:add")) {
        throw new TRPCError({
            code: "FORBIDDEN",
            message: "You don't have permission to add comments"
        });
    }
}

export async function getUserPermissions(userId: number): Promise<string[]> {
    try {
        const userWithPermissions = await db.select({
            permission_name: permissionTable.name
        })
            .from(userTable)
            .innerJoin(roleTable, eq(userTable.role_id, roleTable.id))
            .innerJoin(rolePermissionTable, eq(roleTable.id, rolePermissionTable.role_id))
            .innerJoin(permissionTable, eq(rolePermissionTable.permission_id, permissionTable.id))
            .where(eq(userTable.id, userId));

        return userWithPermissions.map(p => p.permission_name);
    } catch (error) {
        console.error("Error fetching user permissions:", error);
        return [];
    }
}