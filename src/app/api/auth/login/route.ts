import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  encodeSession,
  SESSION_COOKIE_NAME,
} from "@/shared/auth/session";

const LoginSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required.").max(80),
  email: z.string().trim().email("Enter a valid email address.").max(120),
  campusId: z
    .string()
    .trim()
    .min(4, "Enter a valid Campus ID (min 4 characters).")
    .max(32),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = LoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid sign-in details." },
        { status: 400 }
      );
    }

    const session = {
      email: parsed.data.email.toLowerCase(),
      fullName: parsed.data.fullName,
      campusId: parsed.data.campusId.toUpperCase(),
      signedInAt: new Date().toISOString(),
    };

    const res = NextResponse.json({ session }, { status: 200 });
    res.cookies.set(SESSION_COOKIE_NAME, encodeSession(session), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json(
      { error: "Unable to process sign-in." },
      { status: 400 }
    );
  }
}
