// app/page.tsx
import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import LoginAuth from "./_components/auth/login.auth.ui";
import { api } from "../trpc/server.trpc";

export default async function LoginPage() {
  // --- server action used by <form action={loginAction}> ---
  async function loginAction(formData: FormData) {
    "use server";
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    const cookieStore = await cookies();

    if (!email || !password) {
      cookieStore.set("flash_error", "Email and password are required.", {
        path: "/",
        maxAge: 10,
      });
      redirect("/"); // early redirect
    }

    try {
      // Make sure your API returns BOTH: accessToken (short) + refreshToken (long)
      const res = await api.user.auth({ email, password });
      const accessToken = res.data.accessToken;   // ~10–15m expiry
      const refreshToken = res.data.refreshToken; // ~32d expiry

      const common = {
        httpOnly: true,
        sameSite: "lax" as const,
        path: "/",
        secure: process.env.NODE_ENV === "production",
      };

      // Short-lived access token
      cookieStore.set("access_token", accessToken, {
        ...common,
        maxAge: 60 * 60 * 24, // 1 day
      });

      // Long-lived refresh token (your JWT_EXPIRY=32d goes here)
      cookieStore.set("refresh_token", refreshToken, {
        ...common,
        maxAge: 60 * 60 * 24 * 32, // 32 days
      });

      // Optional: clear any stale flash message
      cookieStore.set("flash_error", "", { path: "/", maxAge: 0 });

      // Prefer redirecting *here* so the client doesn’t render a logged-out state first.
      return { success: true, message: "Login successful! Redirecting..." };
    } catch (e: any) {
      const msg = String(e?.message ?? "").toLowerCase();
      const isAuthError = /invalid|incorrect|credential|password|email|unauthorized/i.test(msg);

      const human = isAuthError
        ? "Email or password incorrect."
        : `Login failed: ${e?.message || "Please try again."}`;

      // Set a short-lived flash for UX, then redirect back to login
      const cookieStore = await cookies();
      cookieStore.set("flash_error", human, { path: "/", maxAge: 10 });
      
      return { success: false, message: human };
    }
  }

  return (
    <LoginAuth
      loginAction={loginAction}
    />
  );
}
