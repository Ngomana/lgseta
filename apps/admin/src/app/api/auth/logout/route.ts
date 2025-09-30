import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  const cookieStore = await cookies();

  // Clear access & refresh
  cookieStore.set("access_token", "", { path: "/", maxAge: 0 });
  cookieStore.set("refresh_token", "", { path: "/", maxAge: 0 });

  // Optionally: revoke refresh jti in Redis/DB here

  return NextResponse.json({ success: true });
}
