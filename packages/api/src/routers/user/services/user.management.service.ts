import { CreateUserInput, DeleteUserInput, registerDtoSchema, TRegisterDto, UpdateUserInput } from "@athlon/types";
import { accountTable, db, roleTable, userTable } from "@athlon/db";
import { eq, and } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import bcrypt from "bcryptjs";
import { validateEmailUnique, validateRoleExist, validateUserExist } from "./user.validation.service";

export async function createUserService(input: CreateUserInput) {
  // Validate email uniqueness
  await validateEmailUnique(input.email);

  // Validate role exists
  await validateRoleExist(input.role_id);

  // Hash password
  const hashedPassword = await bcrypt.hash(input.password, 12);

  // Create user in transaction
  const result = await db.transaction(async (tx: any) => {
    // Insert user
    const [newUser] = await tx.insert(userTable)
      .values({
        email: input.email,
        password: hashedPassword,
        role_id: input.role_id,
        account_status: input.account_status
      })
      .returning();

    // Insert account details
    const [newAccount] = await tx.insert(accountTable)
      .values({
        user_id: newUser.id,
        first_name: input.first_name,
        last_name: input.last_name,
        contact_number: input.contact_number,
        profile_image: input.profile_image
      })
      .returning();

    return { user: newUser, account: newAccount };
  });

  // Return user without password
  const { password, ...userWithoutPassword } = result.user;

  return {
    ...userWithoutPassword,
    account: result.account
  };
}

export async function updateUserService(input: UpdateUserInput): Promise<any> {
  // Validate user exists
  await validateUserExist(input.id);

  // If updating email, check for conflicts
  if (input.email) {
    const emailConflict = await db.select()
      .from(userTable)
      .where(and(
        eq(userTable.email, input.email),
        eq(userTable.id, input.id)
      ))
      .limit(1);

    if (emailConflict.length > 0) {
      throw new TRPCError({
        code: "CONFLICT",
        message: "Email already in use by another user"
      });
    }
  }

  // If updating role, verify it exists
  if (input.role_id) {
    await validateRoleExist(input.role_id);
  }

  // Update in transaction
  const result = await db.transaction(async (tx: any) => {
    // Prepare user updates
    const userUpdates: any = {};

    if (input.email) userUpdates.email = input.email;
    if (input.role_id) userUpdates.role_id = input.role_id;
    if (input.account_status) userUpdates.account_status = input.account_status;
    if (input.password) {
      userUpdates.password = await bcrypt.hash(input.password, 12);
    }

    // Update user table if there are changes
    let updatedUser;
    if (Object.keys(userUpdates).length > 0) {
      userUpdates.updated_at = new Date();
      [updatedUser] = await tx.update(userTable)
        .set(userUpdates)
        .where(eq(userTable.id, input.id))
        .returning();
    } else {
      [updatedUser] = await tx.select()
        .from(userTable)
        .where(eq(userTable.id, input.id))
        .limit(1);
    }

    // Prepare account updates
    const accountUpdates: any = {};

    if (input.first_name) accountUpdates.first_name = input.first_name;
    if (input.last_name) accountUpdates.last_name = input.last_name;
    if (input.contact_number !== undefined) accountUpdates.contact_number = input.contact_number;
    if (input.profile_image !== undefined) accountUpdates.profile_image = input.profile_image;

    // Update account table if there are changes
    let updatedAccount;
    if (Object.keys(accountUpdates).length > 0) {
      accountUpdates.updated_at = new Date();
      [updatedAccount] = await tx.update(accountTable)
        .set(accountUpdates)
        .where(eq(accountTable.user_id, input.id))
        .returning();
    } else {
      [updatedAccount] = await tx.select()
        .from(accountTable)
        .where(eq(accountTable.user_id, input.id))
        .limit(1);
    }

    return { user: updatedUser, account: updatedAccount };
  });

  // Return updated user without password
  const { password, ...userWithoutPassword } = result.user;

  return {
    ...userWithoutPassword,
    account: result.account
  };
}

export async function deleteUserService(input: DeleteUserInput) {
  // Validate user exists
  await validateUserExist(input.id);

  // update account status of user to "inactive" (cascade will handle account deletion)
  await db.update(userTable)
    .set({ account_status: 'inactive' })
    .where(eq(userTable.id, input.id));

  return { success: true };
}