import z from "zod";

export const AUTH_ENV_VARIABLE = z.object({
  JWT_SECRET: z.string().min(1, { message: "JWT_SECRET is required" }),
  JWT_EXPIRY: z.union([
    z.string().regex(/^\d+[smhd]$/, "Invalid JWT expiry format"), // e.g., 15m, 1h
    z.number(),
  ]),
  REFRESH_TOKEN_SECRET: z
    .string()
    .min(1, { message: "REFRESH_TOKEN_SECRET is required" }),
});

export const authEnvVariable = AUTH_ENV_VARIABLE.parse(process.env);
