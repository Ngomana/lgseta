import { userTable, roleTable, db } from "@athlon/db";
import { eq } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { generateAccessToken, generateRefreshToken } from "@athlon/auth";
import { GetAuthInput, TRoles } from "@athlon/types";
import { getUserPermissions } from "./user.permissions.service";
// JWT Payload interface
interface JWTPayload {
  userId: number;
  roles: TRoles;
}

export async function userLoginService(input: GetAuthInput) {

  //get user with role information
  const userResults = await db.select({
    id: userTable.id,
    email: userTable.email,
    password: userTable.password,
    role_id: userTable.role_id,
    account_status: userTable.account_status,
    role_type: roleTable.role_type
  })
    .from(userTable)
    .innerJoin(roleTable, eq(userTable.role_id, roleTable.id))
    .where(eq(userTable.email, input.email))
    .limit(1);

  const user = userResults[0];

  // 1. Check if user exists
  if (!user || !(await bcrypt.compare(input.password, user.password))) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Invalid email or password"
    });
  }

  // 2. Check if user account is active
  if (user.account_status !== "active") {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: `Account is ${user.account_status}. Please contact support.`
    });
  }

  // 4. Get user permissions
  const permissions = await getUserPermissions(user.id);

  // 5. Generate JWT tokens
  const accessToken = await generateAccessToken(user.id, user.role_type);
  const refreshToken = await generateRefreshToken(user.id, user.role_type);

  return {
    success: true,
    user: {
      id: user.id,
      email: user.email,
      role_id: user.role_id,
      role_type: user.role_type,
      account_status: user.account_status,
      permissions
    },
    accessToken,
    refreshToken
  };

}

export async function userRefreshTokenService(userRefreshToken: string) {
  try {
    const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET;
    if (!REFRESH_SECRET) {
      throw new Error("REFRESH_TOKEN_SECRET not configured");
    }

    // Verify refresh token
    const decoded = jwt.verify(userRefreshToken, REFRESH_SECRET) as JWTPayload;

    // Get current user data
    const userResult = await db.select({
      id: userTable.id,
      email: userTable.email,
      role_id: userTable.role_id,
      account_status: userTable.account_status,
      role_type: roleTable.role_type
    })
      .from(userTable)
      .innerJoin(roleTable, eq(userTable.role_id, roleTable.id))
      .where(eq(userTable.id, decoded.userId))
      .limit(1);

    const user = userResult[0];

    if (!user || user.account_status !== "active") {
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "Invalid refresh token"
      });
    }

    // Generate new tokens
    const accessToken = await generateAccessToken(user.id, user.role_type);
    const refreshToken = await generateRefreshToken(user.id, user.role_type);

    // Get permissions
    const permissions = await getUserPermissions(user.id);

    return {
      success: true,
      user: {
        id: user.id,
        email: user.email,
        role_type: user.role_type,
        account_status: user.account_status,
        permissions
      },
      accessToken,
      refreshToken
    };

  } catch (error) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Invalid refresh token"
    });
  }
}
