// types/service-result.ts
import { ZodError } from "zod";

export type ServiceResult<T> =
  | { success: true; data: T; error: null }
  | { success: false; data: null; error: ZodError | Error };
