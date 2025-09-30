
"use client";
import type React from "react";
import { motion } from "framer-motion";

export function ToastViewport({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center p-4 gap-2 max-h-screen overflow-hidden pointer-events-none">
      <motion.div
        className="flex flex-col items-center gap-2 w-full max-w-md"
        layout
      >
        {children}
      </motion.div>
    </div>
  );
}
