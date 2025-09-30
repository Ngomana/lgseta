import {
  authDtoSchema,
  inviteUserDtoSchema,
  createUserSchema,
  deleteUserSchema,
  type TInviteUserDto,
  type CreateUserInput,
  type UpdateUserInput,
  updateUserSchema,
  DeleteUserInput,
  getUsersSchema,
  GetUserByIdInput,
  getUserByIdSchema,
  GetUsersInput,
  GetAuthInput,
} from "@athlon/types";
import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
  TRPCContext,
} from "../../trpc";
import { inviteUserService } from "./services/user.invite.service";
import { createUserService, deleteUserService, updateUserService } from "./services/user.management.service";
import { checkAdminAppPermission, checkCreatePermission, checkDeletePermission, checkRoleAssignmentPermission, checkUpdatePermission, checkUserAppPermission, checkViewPermission } from "./services/user.permissions.service"
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { getUsersWithPagination, getUserWithDetails } from "./services/user.query.service";
import { userLoginService, userRefreshTokenService } from "./services/user.auth.service";

export const userRoute = createTRPCRouter({
  //auth route for login
  auth: publicProcedure
    .input(authDtoSchema)
    .mutation(async ({ ctx, input }: { ctx: any; input: GetAuthInput }) => {
      try {
        //call auth service
        const userauth = await userLoginService(input);
        //check permission
        const appSource = ctx.headers.get('x-app-source');
        // In your auth route
        if (appSource === "admin") {
          checkAdminAppPermission(userauth.user);
        } else if (appSource === "user") {
          checkUserAppPermission(userauth.user);
        } else {
          // Handle case where app source is missing or invalid
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "Invalid or missing app source"
          });
        }

        return {
          success: true,
          data: userauth,
          message: "Login successful"
        };
      } catch (error) {
        if (error instanceof TRPCError) throw error;

        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Something went wrong"
        });
      }
    }),
  currentUser: protectedProcedure
    .query(async ({ ctx }: { ctx: TRPCContext }) => {
      return {
        success: true,
        data: ctx.user || null,
        message: "Current user fetched successfully"
      }
    }),
  logout: publicProcedure
    .mutation(async ({ ctx }: { ctx: any }) => {
      try {
        // For JWT tokens, logout is typically handled client-side by removing the token
        // Implement token blacklisting for enhanced security
        const token = ctx.token; // Assuming token is available in context

        if (token) {
          // Add token to blacklist (you'll need to implement a blacklist service)
          // This could be stored in Redis, database, or memory cache
          // Example: await TokenBlacklistService.blacklistToken(token);

          // You could also get the token expiry and store it until expiry
          // This prevents the need to store tokens indefinitely
        }

        // Optional: Log the logout event for audit purposes
        console.log(`User ${ctx.user?.id} logged out at ${new Date().toISOString()}`);

      } catch (error) {
        // Don't throw error for logout - even if blacklisting fails, 
        // client-side token removal is the primary logout mechanism
        console.error('Logout cleanup failed:', error);
      }
      return {
        success: true,
        message: "Logged out successfully"
      };
    }),
  //refresh token route
  refreshToken: publicProcedure
    .input(z.object({ refreshToken: z.string() }))
    .mutation(async ({ input, ctx }) => {
      try {
        //call auth service
        const userRefreshToken = await userRefreshTokenService(input.refreshToken);

        return {
          success: true,
          data: userRefreshToken,
          message: "Token refreshed successfully"
        };
      } catch (error) {
        if (error instanceof TRPCError) throw error;

        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Something went wrong"
        });
      }
    }),

  //CRUD routes for user management
  create: protectedProcedure
    .input(createUserSchema)
    .mutation(async ({ ctx, input }: { ctx: any; input: CreateUserInput }) => {
      try {
        //check permission
        checkCreatePermission(ctx.user);
        //create user
        const newUser = await createUserService(input);

        return {
          success: true,
          data: newUser,
          message: "User created successfully"
        }

      } catch (error) {
        if (error instanceof TRPCError) throw error;

        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Something went wrong"
        });
      }
    }),
  update: protectedProcedure
    .input(updateUserSchema)
    .mutation(async ({ ctx, input }: { ctx: any, input: UpdateUserInput }) => {
      try {
        //check permission
        checkUpdatePermission(ctx.user, input.id);
        if (input.role_id) {
          checkRoleAssignmentPermission(ctx.user);
        }
        // Proceed with update
        const updatedUser = await updateUserService(input);

        return {
          success: true,
          data: updatedUser,
          message: "User updated successfully"
        }

      } catch (error) {
        if (error instanceof TRPCError) throw error;

        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Something went wrong"
        });
      }
    }),
  delete: protectedProcedure
    .input(deleteUserSchema)
    .mutation(async ({ ctx, input }: { ctx: any, input: DeleteUserInput }) => {
      try {
        //check permission
        checkDeletePermission(ctx.user, input.id);
        // Proceed with delete (soft delete by setting account_status to 'inactive')
        const deletedUser = await deleteUserService(input);

        return {
          success: true,
          data: deletedUser,
          message: "User disabled successfully"
        }
      } catch (error) {
        if (error instanceof TRPCError) throw error;

        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Something went wrong"
        });
      }
    }),
  inviteUser: protectedProcedure
    .input(inviteUserDtoSchema)
    .mutation(async ({ ctx, input }: { ctx: any, input: TInviteUserDto }) => {
      return await inviteUserService(input);
    }),

  //Get user details
  fetchUser: protectedProcedure
    .query(async ({ ctx }: { ctx: TRPCContext }) => {
      try {
        //fetch user details
        const user = await getUserWithDetails(ctx);
        if (!user) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "User not found"
          });
        }

        return {
          success: true,
          data: user,
          message: "User fetched successfully"
        }

      } catch (error) {
        if (error instanceof TRPCError) throw error;

        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Something went wrong"
        });
      }
    }),
  fetchUserWithPagination: protectedProcedure
    .input(getUsersSchema)
    .query(async ({ ctx, input }: { ctx: TRPCContext, input: GetUsersInput }) => {
      try {
        //fetch users with pagination
        const users = await getUsersWithPagination(input, ctx);

        return {
          success: true,
          data: users,
          message: "Users fetched successfully"
        };
      } catch (error) {
        if (error instanceof TRPCError) throw error;

        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Something went wrong"
        });
      }
    }),
});
