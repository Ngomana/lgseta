import { z } from "zod";

export const historyDto = z.object({
  ipAddress: z.string().nullable().optional(),
  userAgent: z.string().nullable().optional(),

  deviceInfo: z.record(z.any()).nullable().optional(),
  location: z.record(z.any()).nullable().optional(),

  loginAt: z
    .preprocess(
      (arg) => (arg ? new Date(arg as string | number | Date) : undefined),
      z.date(),
    )
    .optional(),

  logoutAt: z
    .preprocess(
      (arg) =>
        arg === null || arg === undefined
          ? null
          : new Date(arg as string | number | Date),
      z.date().nullable(),
    )
    .optional(),

  lastActiveAt: z
    .preprocess(
      (arg) =>
        arg === null || arg === undefined
          ? null
          : new Date(arg as string | number | Date),
      z.date().nullable(),
    )
    .optional(),

  isActive: z.boolean().default(true),
});

export type THistoryDto = z.infer<typeof historyDto>;
