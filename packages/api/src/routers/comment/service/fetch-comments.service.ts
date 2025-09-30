import { db, commentTable, ticketTable, userTable, accountTable, roleTable } from "@athlon/db";
import { eq, desc, asc, and, sql } from "drizzle-orm";
import { TRPCContext } from "../../../trpc";
import { GetCommentDetails } from "@athlon/types";
import { TRPCError } from "@trpc/server";

export async function fetchCommentsService() {
  try {
    // Fetch comments WITH user data joined
    const comments = await db
      .select({
        // Comment fields
        id: commentTable.id,
        ticket_id: commentTable.ticket_id,
        user_id: commentTable.user_id,
        content: commentTable.content,
        created_at: commentTable.created_at,
        updated_at: commentTable.updated_at,
        isInitial: commentTable.isInitial,
        is_deleted: commentTable.is_deleted,
        // User fields (author of the comment)
        author_name: sql`${accountTable.first_name} || ' ' || ${accountTable.last_name}`.as("author_name"),
        author_role: roleTable.role_type,
      })
      .from(userTable)
      .innerJoin(commentTable, eq(userTable.id, commentTable.user_id))
      .innerJoin(roleTable, eq(userTable.role_id, roleTable.id)) // JOIN with role table
      .innerJoin(ticketTable, eq(commentTable.ticket_id, ticketTable.id)) // JOIN with comment table
      .innerJoin(accountTable, eq(userTable.id, accountTable.user_id)) // JOIN with account table
      .where(eq(commentTable.is_deleted, false))
      .orderBy(asc(commentTable.created_at));

    if (!comments || comments.length === 0) {
      throw new Error("No comments found");
    }
    return comments.map(comment => ({
      id: comment.id,
      ticket_id: comment.ticket_id,
      user_id: comment.user_id,
      content: comment.content,
      created_at: comment.created_at,
      updated_at: comment.updated_at,
      isInitial: comment.isInitial,
      is_deleted: comment.is_deleted,
      author_name: comment.author_name,
      author_role: comment.author_role,
    }));
  } catch (error) {
    console.error("Error fetching comments:", error);
    throw new Error("Error fetching comments");
  }
}

export async function fetchUserComments(ctx: TRPCContext) : Promise<GetCommentDetails[]> {
  try {
    if (!ctx.user?.id) {
      throw new TRPCError({ code: "UNAUTHORIZED", message: "User not authenticated" });
    }

    const userId = ctx.user.id;

    const userComments = await db
      .select({
        id: commentTable.id,
        ticket_id: commentTable.ticket_id,
        user_id: commentTable.user_id,
        content: commentTable.content,
        created_at: commentTable.created_at,
        updated_at: commentTable.updated_at,
        isInitial: commentTable.isInitial,
        is_deleted: commentTable.is_deleted,
        // User fields (author of the comment)
        author_name: sql`${accountTable.first_name} || ' ' || ${accountTable.last_name}`.as("author_name"),
        author_role: roleTable.role_type,
      })
      .from(userTable)
      .innerJoin(ticketTable, eq(userTable.id, ticketTable.user_id))
      .innerJoin(commentTable, eq(commentTable.ticket_id, ticketTable.id))
      .innerJoin(roleTable, eq(userTable.role_id, roleTable.id)) // JOIN with role table
      .innerJoin(accountTable, eq(userTable.id, accountTable.user_id)) // JOIN with account table
      .where(and(eq(commentTable.isInitial, true), eq(commentTable.user_id, userId)))
      .orderBy(desc(commentTable.created_at));

    if (!userComments || userComments.length === 0) {
      console.log("No comments found for the user");
    }
    // Return the fetched user comments
    return userComments.map(comment => ({
      id: comment.id,
      ticket_id: comment.ticket_id,
      user_id: comment.user_id,
      content: comment.content,
      isInitial: comment.isInitial,
      is_deleted: comment.is_deleted,
      author_name: String(comment.author_name),
      author_role: comment.author_role,
    }));

  } catch (error) {
    console.error("Error fetching user comments:", error);
    throw new Error("Error fetching user comments");
  }
}