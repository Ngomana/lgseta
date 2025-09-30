import z from "zod";
import { transporter } from "../../utils/email.config";

export const testEmailSchema = z.object({
  message: z.string(),
  email: z.string(),
  subject: z.string().optional().default("Test Email from Helpdesk"),
  name: z.string().optional().default("Helpdesk Team"),
});

export async function sendTestEmail(
  email: string,
  from: string,
  subject: string,
  html: any,
) {
  const sendEmail = await transporter.sendMail({
    from: from,
    to: email,
    subject: subject,
    html: html,
  });

  return sendEmail;
}
