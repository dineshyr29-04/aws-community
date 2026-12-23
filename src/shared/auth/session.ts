import crypto from "node:crypto";
import { cookies } from "next/headers";

export interface AttendeeSession {
  email: string;
  fullName: string;
  campusId: string;
  signedInAt: string;
}

const COOKIE_NAME = "scd_session";
const SECRET =
  process.env.SESSION_SECRET || "dev-only-scd-mangaluru-secret-change-me";

function sign(payloadB64: string): string {
  return crypto
    .createHmac("sha256", SECRET)
    .update(payloadB64)
    .digest("base64url");
}

export function encodeSession(session: AttendeeSession): string {
  const payloadB64 = Buffer.from(JSON.stringify(session), "utf8").toString(
    "base64url"
  );
  const sig = sign(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function decodeSession(token: string | undefined): AttendeeSession | null {
  if (!token || !token.includes(".")) return null;
  const [payloadB64, sig] = token.split(".");
  if (!payloadB64 || !sig) return null;
  const expected = sign(payloadB64);
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
    return null;
  }
  try {
    return JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as AttendeeSession;
  } catch {
    return null;
  }
}

export async function getServerSession(): Promise<AttendeeSession | null> {
  const store = await cookies();
  return decodeSession(store.get(COOKIE_NAME)?.value);
}

export const SESSION_COOKIE_NAME = COOKIE_NAME;
