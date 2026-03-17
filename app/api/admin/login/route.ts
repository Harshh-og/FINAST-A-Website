import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, getAdminAccessKey } from "@/lib/firebase/admin-session";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const { accessKey } = (await request.json()) as { accessKey?: string };
    const expectedKey = getAdminAccessKey();

    if (!expectedKey) {
      return NextResponse.json(
        { success: false, message: "ADMIN_ACCESS_KEY is not configured." },
        { status: 500 },
      );
    }

    if (!accessKey || accessKey !== expectedKey) {
      return NextResponse.json(
        { success: false, message: "Invalid admin access key." },
        { status: 401 },
      );
    }

    const response = NextResponse.json({ success: true, message: "Admin access granted." });
    response.cookies.set({
      name: ADMIN_SESSION_COOKIE,
      value: expectedKey,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 8,
    });

    return response;
  } catch {
    return NextResponse.json({ success: false, message: "Unable to authenticate admin access." }, { status: 500 });
  }
}

