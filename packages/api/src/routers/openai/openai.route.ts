import { createTRPCRouter, protectedProcedure, publicProcedure, TRPCContext } from "../../trpc";
import { analyzeTicketDescription } from "../../utils/openai/services/ticket.analyzer";
import { analyzeUserMessage } from "../../utils/openai/services/ticket.assistant";
import { z } from "zod";
import { AITipsResponse } from "@athlon/types";
import { getDailyTips } from "../../utils/openai/services/tips/ai.tips";
import { TRPCError } from "@trpc/server";


export const openaiRoute = createTRPCRouter({
  //OpenAi 
  analyzeDescription: protectedProcedure
    .input(
      z.object({
        description: z.string().min(1).max(2000),
      })
    )
    .mutation(async ({ input }: { input: { description: string } }) => {
      try {
        const analysis = await analyzeTicketDescription(input.description);
        return {
          success: true,
          data: analysis,
        };
      } catch (error) {
        console.error('Ticket analysis error:', error);

        return {
          success: false,
          error: error instanceof Error ? error.message : 'Analysis failed',
        };
      }
    }),

  analyzeMessage: publicProcedure
    .input(
      z.object({
        message: z.string().min(1).max(2000),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const analysis = await analyzeUserMessage(input.message);
        return {
          success: true,
          data: analysis,
        };
      } catch (error) {
        console.error('Message analysis error:', error);
        return {
          success: false,
          error: error instanceof Error ? error.message : 'Analysis failed',
        };
      }
    }),

  getDailyTips: publicProcedure.query(async (): Promise<AITipsResponse[]> => {
    try {
      const tips = await getDailyTips();

      if (!Array.isArray(tips) || tips.length === 0) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Invalid tips data received'
        });
      }

      return tips;
    } catch (error) {
      console.error('Error fetching daily tips:', error);

      // Let tRPC handle the error response format
      if (error instanceof TRPCError) {
        throw error;
      }

      throw new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message: error instanceof Error ? error.message : 'Failed to fetch daily tips'
      });
    }
  }),
});
