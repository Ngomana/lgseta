import { createTRPCRouter, createCallerFactory } from "../trpc";
import { ticketRoute } from "./ticket/ticket.route";
import { userRoute } from "./user/user.route";
import { commentRoute } from "./comment/comment.route";
import { openaiRoute } from "./openai/openai.route";
import { assetRoute } from "./assets/assets.route";

export const appRouter = createTRPCRouter({
  user: userRoute,
  ticket: ticketRoute,
  comment: commentRoute,
  openai: openaiRoute,
  asset: assetRoute,
});
// export type definition of API
export type AppRouter = typeof appRouter;
export const createCaller = createCallerFactory(appRouter);
