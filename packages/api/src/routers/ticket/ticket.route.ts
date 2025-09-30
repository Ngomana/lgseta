import { PostTicketDto, PostTicketDetails, updateTicketDto, updateTicketStatusDto, assignTicketDto, UpdateTicketDetails, UpdateTicketStatus, AssignTicketDetails } from "@athlon/types";
import { createTRPCRouter, protectedProcedure, publicProcedure, TRPCContext } from "../../trpc";
import { createUserTicketService } from "./service/create/create.user.ticket.service";
import { fetchAllTicketsService } from "./service/fetch/fetch.tickets.service";
import { updateTicketService, updateTicketStatusService } from "./service/update/update.ticket.service";
import { checkViewPermission } from "../user/services/user.permissions.service";
import { assign } from "nodemailer/lib/shared";
import { assignTicketService } from "./service/update/assign.ticket.service";
import { Update } from "drizzle-orm";
import { fetchTicketsByUserId } from "./service/fetch/fetch.user.tickets.service";
import { fetchTicketsByAssignedId } from "./service/fetch/fetch.assigned.tickets.service";
import { createAdminTicketService } from "./service/create/create.admin.ticket.service";

export const ticketRoute = createTRPCRouter({
  createTicket: protectedProcedure
    .input(PostTicketDto)
    .mutation(async ({ input, ctx }: { input: PostTicketDetails, ctx: TRPCContext }) => {
      return await createUserTicketService(input, ctx);
    }),
    createAdminTicket: protectedProcedure
    .input(PostTicketDto)
    .mutation(async ({ input, ctx }: { input: PostTicketDetails, ctx: TRPCContext }) => {
      return await createAdminTicketService(input, ctx);
    }),
  fetchTicketsByUserId: protectedProcedure
    .query(async ({ ctx }: { ctx: TRPCContext }) => {
      try {
        const tickets = await fetchTicketsByUserId(ctx);
        return {
          success: true,
          data: tickets,
          message: "Tickets fetched successfully"
        };
      } catch (error) {
        console.error("Error fetching tickets:", error);
        return {
          success: false,
          message: "Failed to fetch tickets"
        };
      }
    }),
  fetchTicketsByAssignedId: protectedProcedure
    .query(async ({ ctx }: { ctx: TRPCContext }) => {
      try {
        const tickets = await fetchTicketsByAssignedId(ctx);
        return {
          success: true,
          data: tickets,
          message: "Tickets fetched successfully"
        };
      } catch (error) {
        console.error("Error fetching tickets:", error);
        return {
          success: false,
          message: "Failed to fetch tickets"
        };
      }
    }),
  fetchAlltickets: protectedProcedure
    .query(async ({ ctx }: { ctx: TRPCContext }) => {
      // Check if user has view permission
      // Implement logic to fetch all tickets here
      // For example, you might call a service function like fetchAllTicketsService()
      // const tickets = await fetchAllTicketsService(ctx);
      try {
        const allTicktes = await fetchAllTicketsService(ctx);
        return {
          success: true,
          data: allTicktes,
          message: "All tickets fetched successfully"
        };
      } catch (error) {
        console.error("Error fetching all tickets:", error);
        return {
          success: false,
          message: "Failed to fetch all tickets"
        };
      }
    }),
  updateTicket: protectedProcedure
    .input(updateTicketDto)
    .mutation(async ({ input, ctx }: { input: UpdateTicketDetails, ctx: TRPCContext }) => {
      return await updateTicketService(input, ctx);
    }),
  updateTicketStatus: protectedProcedure
    .input(updateTicketStatusDto)
    .mutation(async ({ input, ctx }: { input: UpdateTicketStatus, ctx: TRPCContext }) => {
      return await updateTicketStatusService(input, ctx);
    }),
  assignTicket: protectedProcedure
    .input(assignTicketDto)
    .mutation(async ({ input, ctx }: { input: AssignTicketDetails, ctx: TRPCContext }) => {
      return await assignTicketService(input, ctx);
    }),
});
