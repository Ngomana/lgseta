import { db, userTable, accountTable, roleTable } from "@athlon/db";
import { GetUsersInput, UserOutput } from "@athlon/types";
import { eq, ilike, or, asc, desc, and, sql } from "drizzle-orm";
import { TRPCContext } from "../../../trpc";
import { TRPCError } from "@trpc/server";

export async function getUserWithDetails(ctx: TRPCContext): Promise<UserOutput | null> {
  if (!ctx.user?.id) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: "User not authenticated" });
  }
  
  const userId = ctx.user.id;

  const user = await db.select({
    id: userTable.id,
    email: userTable.email,
    role_id: userTable.role_id,
    account_status: userTable.account_status,
    created_at: userTable.created_at,
    updated_at: userTable.updated_at,
    // Account details
    full_name: sql`${accountTable.first_name} || ' ' || ${accountTable.last_name}`.as("assigned"),
    contact_number: accountTable.contact_number,
    profile_image: accountTable.profile_image,
    // Role details
    role_type: roleTable.role_type
  })
    .from(userTable)
    .innerJoin(accountTable, eq(userTable.id, accountTable.user_id))
    .innerJoin(roleTable, eq(userTable.role_id, roleTable.id))
    .where(eq(userTable.id, userId))
    .limit(1);

  if (!user[0]) return null;

  const result = user[0];
  // Type guard to ensure required fields are not null
  if (!result.role_type || !result.created_at || !result.updated_at ||
    !result.full_name) {
    return null;
  }

  return result as UserOutput;
}

export async function getUsersWithPagination(input: GetUsersInput, ctx: TRPCContext) {
  if (!ctx.user || !ctx.user.id) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: "User not authenticated" });
  }

  const { page, limit, search, role_id, account_status, sort_by, sort_order } = input;
  const offset = (page - 1) * limit;

  // Build where conditions
  const whereConditions = [];

  if (search) {
    whereConditions.push(
      or(
        ilike(userTable.email, `%${search}%`),
        ilike(accountTable.first_name, `%${search}%`),
        ilike(accountTable.last_name, `%${search}%`)
      )
    );
  }

  if (role_id) {
    whereConditions.push(eq(userTable.role_id, role_id));
  }

  if (account_status) {
    whereConditions.push(eq(userTable.account_status, account_status));
  }

  const whereClause = whereConditions.length > 0
    ? and(...whereConditions)
    : undefined;

  // Determine sort column and order
  const sortColumn = sort_by === "first_name" || sort_by === "last_name"
    ? accountTable[sort_by]
    : userTable[sort_by];

  const orderBy = sort_order === "asc" ? asc(sortColumn) : desc(sortColumn);

  // Get users with account details and role info
  const users = await db.select({
    id: userTable.id,
    email: userTable.email,
    role_id: userTable.role_id,
    account_status: userTable.account_status,
    created_at: userTable.created_at,
    updated_at: userTable.updated_at,
    // Account details
    full_name: sql`${accountTable.first_name} || ' ' || ${accountTable.last_name}`.as("full_name"),
    contact_number: accountTable.contact_number,
    profile_image: accountTable.profile_image,
    // Role details
    role_type: roleTable.role_type
  })
    .from(userTable)
    .leftJoin(accountTable, eq(userTable.id, accountTable.user_id))
    .leftJoin(roleTable, eq(userTable.role_id, roleTable.id))
    .where(whereClause)
    .orderBy(orderBy)
    .limit(limit)
    .offset(offset);

  // Get total count for pagination
  const totalCountResult = await db.select({ count: userTable.id })
    .from(userTable)
    .leftJoin(accountTable, eq(userTable.id, accountTable.user_id))
    .where(whereClause);

  const total = totalCountResult.length;
  const totalPages = Math.ceil(total / limit);

  return {
    users,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasMore: page < totalPages
    }
  };
}

