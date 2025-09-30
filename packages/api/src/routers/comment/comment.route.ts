import { on } from "nodemailer/lib/xoauth2";
import z from "zod";
import { createTRPCRouter, protectedProcedure, publicProcedure, TRPCContext } from "../../trpc";
import { addCommentService } from "./service/add-comment.service";
import { fetchCommentsService, fetchUserComments } from "./service/fetch-comments.service";
import { CommentEventEmitter } from "./comment.event-emitter";


export const commentRoute = createTRPCRouter({
  addComment: protectedProcedure
    .input(z.object({ ticketId: z.number(), content: z.string(), isInitial: z.boolean().optional() }))
    .mutation(async ({ input, ctx }) => {
      try {
        //check permission here

        // run addcomment service
        const newComment = await addCommentService(input.ticketId, {
          content: input.content,
          isInitial: input.isInitial ?? false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }, ctx);

        return {
          success: true,
          data: newComment,
          message: "Comment added successfully",
        };
      } catch (error) {
        console.error("Error adding comment:", error);
        return {
          success: false,
          message: "Failed to add comment",
        };
      }
    }),
  fetchComments: protectedProcedure
    .query(async () => {
      try {
        //check permission here

        // run fetch comments service
        const comments = await fetchCommentsService();
        return {
          success: true,
          data: comments,
          message: "Comments fetched successfully",
        };
      } catch (error) {
        console.error("Error fetching comments:", error);
        return {
          success: false,
          message: "Failed to fetch comments",
        };
      }
    }),
  fetchUserComments: protectedProcedure
    .query(async ({ ctx } : { ctx: TRPCContext }) => {
      try {
        //check permission here

        // run fetch user comments service
        const comments = await fetchUserComments(ctx);
        return {
          success: true,
          data: comments,
          message: "User comments fetched successfully",
        };
      } catch (error) {
        console.error("Error fetching user comments:", error);
        return {
          success: false,
          message: "Failed to fetch user comments",
        };
      }
    }),

  // Websocket subscription for new comments
  onCommentAdded: protectedProcedure.subscription(async function* ({ signal }) {
    for await (const eventArgs of on(CommentEventEmitter, "commentAdded", {
      signal,
    })) {
      const comment = eventArgs[0];
      yield comment;
    }
  }),
}); 