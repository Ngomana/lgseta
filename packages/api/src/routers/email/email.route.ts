import { createTRPCRouter, publicProcedure } from "../../trpc";
import { sendTestEmail, testEmailSchema } from "./test-email.service";

export const emailRoute = createTRPCRouter({
  testEmail: publicProcedure
    .input(testEmailSchema)
    .mutation(async ({ input }) => {
      return await sendTestEmail(input.email, input.name, input.subject, input.message);
    }),
});
