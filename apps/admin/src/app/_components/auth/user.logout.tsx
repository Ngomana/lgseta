// src/lib/auth-actions.ts (or wherever you want to put it)
'use client'

import { useRouter } from "next/navigation"; // Note: next/navigation, not next/router

export function useLogout() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.replace("/");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return handleLogout;
}