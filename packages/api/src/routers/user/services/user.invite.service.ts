import { db, redis } from "@athlon/db";
import { TInviteUserDto } from "@athlon/types";
import { eq } from "drizzle-orm";
import { v4 as uuid } from "uuid";

/**
 * Invite one or multiple users.
 * Handles duplicates, pending invites, and safely stores in Redis.
 */
export async function inviteUserService(
  data: TInviteUserDto | TInviteUserDto[],
) {
  const users = Array.isArray(data) ? data : [data];

  const success: string[] = [];
  const failed: { email: string; reason: string }[] = [];

  for (const user of users) {
    try {
      // Check if user already exists in DB
      const existingUser = await db.query.userTable.findFirst({
        where: (table) => eq(table.email, user.email),
      });
      if (existingUser) throw new Error("User already exists");

      // Check if user is already pending in Redis
      const pendingUserKey = await redis.get(user.email);
      if (pendingUserKey) throw new Error("User already pending");

      // Generate a unique key for this invite
      const inviteKey = uuid();

      // Store user data in Redis under the unique key
      await redis.set(inviteKey, JSON.stringify(user));

      // Map email → inviteKey for easy lookup
      await redis.set(user.email, inviteKey);

      // TODO: Send invitation email here

      success.push(user.email);
    } catch (err) {
      failed.push({
        email: user.email,
        reason: err instanceof Error ? err.message : "Unknown error",
      });
    }
  }

  return {
    message: "Invitation process completed",
    success,
    failed,
  };
}
