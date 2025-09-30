"use client";
import type React from "react";
import { createContext, useCallback, useContext, useState } from "react";
import { ToastViewport } from "./toast-viewport";
import { Toast } from "./toast.ui";

export type ToastType = "error" | "info" | "success";

export interface ToastProps {
  id: string;
  title: string;
  message: string;
  type: ToastType;
  duration?: number;
}

interface ToastContextType {
  toasts: ToastProps[];
  addToast: (toast: Omit<ToastProps, "id">) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastProps[]>([]);

  const addToast = useCallback((toast: Omit<ToastProps, "id">) => {
    const id = Math.random().toString(36).substring(2, 9);

    // Calculate duration based on message length if not provided
    let duration = toast.duration;
    if (!duration) {
      // Base duration of 5 seconds
      const baseDuration = 5000;
      // Add 100ms per character over 50 characters, up to a maximum of 10 seconds
      const messageLength = toast.message.length;
      duration = Math.min(
        baseDuration + Math.max(0, messageLength - 50) * 100,
        10000,
      );
    }

    setToasts((prev) => [...prev, { ...toast, id, duration }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <ToastViewport>
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            id={toast.id}
            title={toast.title}
            message={toast.message}
            type={toast.type}
            duration={toast.duration}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </ToastViewport>
    </ToastContext.Provider>
  );
}

export const useToastContext = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToastContext must be used within a ToastProvider");
  }
  return context;
};
