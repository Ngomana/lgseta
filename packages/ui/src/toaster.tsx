"use client"

import { useToast } from "./toast/use-toast-hook"
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "./toast"

export function Toaster() {
  // With a hook that returns only actions (success/error/info),
  // the provider manages rendering internally. No mapping needed.
  return (
    <ToastProvider>
      <ToastViewport />
    </ToastProvider>
  )
}
