
"use client";

import {
  useToastContext,
  type ToastType,
} from "./toast-provider";

interface ToastOptions {
  title?: string;
  duration?: number;
}

export function useToast() {
  const { addToast } = useToastContext();

  const toasts = {
    error: (message: string, options?: ToastOptions | undefined) => {
      addToast({
        title: options?.title || "Error",
        message,
        type: "error" as ToastType,
        duration: options?.duration,
      });
    },

    info: (message: string, options?: ToastOptions) => {
      addToast({
        title: options?.title || "Info",
        message,
        type: "info" as ToastType,
        duration: options?.duration,
      });
    },

    success: (message: string, options?: ToastOptions) => {
      addToast({
        title: options?.title || "Success",
        message,
        type: "success" as ToastType,
        duration: options?.duration,
      });
    },
  };

  return toasts;
}
