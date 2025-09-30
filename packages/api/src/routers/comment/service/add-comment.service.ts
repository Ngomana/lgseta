import { db, commentTable } from "@athlon/db";
import { CommentEventEmitter } from "../comment.event-emitter";
import { TRPCContext } from "../../../trpc";

export async function addCommentService(ticketId: number, commentData: any, ctx: TRPCContext) {
  try {
    // Ensure user is authenticated
    if (!ctx.user?.id) {
      throw new Error("User not authenticated");
    }
    const user = ctx.user;
    // Assuming commentData is already sanitized and validated
    const modifiedData = {
      ...commentData,
      ticket_id: ticketId,
      user_id: user.id, // Use provided userId or null if not available
      created_at: new Date(commentData.created_at),
      updated_at: new Date(commentData.updated_at)
    };

    await db.insert(commentTable).values(modifiedData);

    // Emit an event for the new comment
    CommentEventEmitter.emit("commentAdded", { ticketId, content: modifiedData });

    return modifiedData;
  } catch (error) {
    console.error("Error adding comment:", error);
    throw new Error("Error inserting comment");
  }
}