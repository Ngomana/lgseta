import { createTransport } from "nodemailer";

import { apiEnv } from "../../env.api";

export const transporter = createTransport({
  host: String(apiEnv.EMAIL_HOST),
  port: Number(apiEnv.EMAIL_PORT),
  secure: true,
  auth: {
    user: apiEnv.EMAIL_USER,
    pass: apiEnv.EMAIL_PASSWORD,
  },
});

export async function sendEmail(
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
