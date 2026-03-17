import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE } from "@/lib/firebase/admin-session";

export const runtime = "nodejs";

export async function POST() {
  const response = NextResponse.json({ success: true, message: "Logged out." });
  response.cookies.set({
    name: ADMIN_SESSION_COOKIE,
    value: "",
    path: "/",
    maxAge: 0,
  });

  return response;
}

