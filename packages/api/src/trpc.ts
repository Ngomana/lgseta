import { initTRPC, TRPCError } from "@trpc/server";
import { TRoles, AccountStatus } from "@athlon/types";
import superjson from "superjson";
import { ZodError } from "zod";
import { db } from "@athlon/db"; // Import your Drizzle database instance
import {
  userTable,
  roleTable,
  rolePermissionTable,
  permissionTable,
} from "@athlon/db";
import { eq } from "drizzle-orm";
import { verifyJwt } from "@athlon/auth";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// ===== CONTEXT TYPES =====

export interface AuthenticatedUser {
  id: number;
  email: string;
  role_id: number;
  role_type: TRoles;
  account_status: AccountStatus;
  permissions: string[];
}

export interface TRPCContext {
  headers: Headers;
  user?: AuthenticatedUser; // Optional for public procedures
}

// ===== PERMISSION HELPER FUNCTIONS =====

async function getUserPermissions(userId: number): Promise<string[]> {
  try {
    const userWithPermissions = await db
      .select({
        permission_name: permissionTable.name,
      })
      .from(userTable)
      .innerJoin(roleTable, eq(userTable.role_id, roleTable.id))
      .innerJoin(
        rolePermissionTable,
        eq(roleTable.id, rolePermissionTable.role_id),
      )
      .innerJoin(
        permissionTable,
        eq(rolePermissionTable.permission_id, permissionTable.id),
      )
      .where(eq(userTable.id, userId));

    return userWithPermissions.map((p) => p.permission_name);
  } catch (error) {
    console.error("Error fetching user permissions:", error);
    return [];
  }
}

async function getAuthenticatedUser(
  userId: number,
): Promise<AuthenticatedUser | null> {
  try {
    const userResult = await db
      .select({
        id: userTable.id,
        email: userTable.email,
        role_id: userTable.role_id,
        account_status: userTable.account_status,
        role_type: roleTable.role_type,
      })
      .from(userTable)
      .innerJoin(roleTable, eq(userTable.role_id, roleTable.id))
      .where(eq(userTable.id, userId))
      .limit(1);

    if (userResult.length === 0) {
      return null;
    }

    const user = userResult[0];

    // Check if user exists and account is active
    if (!user || user.account_status !== "active") {
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: `Account is ${user?.account_status || "not found"}. Please contact an administrator.`,
      });
    }
    // Get user permissions
    const permissions = await getUserPermissions(userId);

    return {
      id: user.id,
      email: user.email,
      role_id: user.role_id,
      role_type: user.role_type,
      account_status: user.account_status,
      permissions,
    };
  } catch (error) {
    if (error instanceof TRPCError) throw error;
    console.error("Error fetching authenticated user:", error);
    return null;
  }
}

// ===== HEADER EXTRACTION HELPER =====
async function extractUserFromHeaders(
  headers: Headers,
): Promise<number | null> {
  const authHeader = headers.get("authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.replace("Bearer ", "");
  const payload = verifyJwt(token);

  return payload?.userId || null;
}

// ===== CONTEXT CREATION =====

export const createTRPCContext = async (opts: {
  headers: Headers;
  req?: Request;
}) => {
  let userId: number | null = null;

  // Try to get user from Authorization header (client requests)
  userId = await extractUserFromHeaders(opts.headers);

  // If no auth header, try cookies (server requests)
  if (!userId && typeof window === "undefined") {
    try {
      const cookieStore = await cookies();
      const accessToken = cookieStore.get("access_token")?.value;
      if (accessToken) {
        const payload = verifyJwt(accessToken);
        userId = payload?.userId || null;
      }
    } catch {
      // Cookie access might fail in some contexts
    }
  }

  let user: AuthenticatedUser | undefined;
  if (userId) {
    const authenticatedUser = await getAuthenticatedUser(userId);
    if (authenticatedUser) {
      user = authenticatedUser;
    }
  }

  return {
    headers: opts.headers,
    user,
  } as TRPCContext;
};
// ===== TRPC SETUP =====

const t = initTRPC.context<typeof createTRPCContext>().create({
  transformer: superjson,
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError:
          error.cause instanceof ZodError ? error.cause.flatten() : null,
      },
    };
  },
});

export const createCallerFactory = t.createCallerFactory;
export const createTRPCRouter = t.router;
// ===== MIDDLEWARE =====

const timingMiddleware = t.middleware(async ({ next, path }) => {
  const start = Date.now();

  // Remove random delay in production
  if (process.env.NODE_ENV === "development") {
    const waitMs = Math.floor(Math.random() * 400) + 100;
    await new Promise((resolve) => setTimeout(resolve, waitMs));
  }

  const result = await next();
  const end = Date.now();
  console.log(`[TRPC] ${path} took ${end - start}ms to execute`);
  return result;
});

const authMiddleware = t.middleware(async ({ next, ctx }) => {
  //if (!ctx.user) {
  //console.error("authMiddleware - UNAUTHORIZED: Authentication required");
  //}
  return next({
    ctx: {
      ...ctx,
      //user: ctx.user, // now guaranteed non-null in downstream procedures
    },
  });
});

// ===== PROCEDURES =====

export const publicProcedure = t.procedure.use(timingMiddleware);

export const protectedProcedure = t.procedure
  .use(timingMiddleware)
  .use(authMiddleware);

// ===== CONTEXT TYPE EXPORT =====

export type Context = Awaited<ReturnType<typeof createTRPCContext>>;
