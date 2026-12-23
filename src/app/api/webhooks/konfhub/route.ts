import { NextRequest, NextResponse } from "next/server";

/**
 * KonfHub Webhook Receiver (Owner: Web Dev Head)
 * 1. Verify KonfHub webhook signature/authenticity
 * 2. Parse purchase / cancellation payload
 * 3. Upsert booking record idempotently and unlock/invalidate snack coupon
 */
export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();
    // TODO: Verify KonfHub signature header and reconcile against KonfHub API
    return NextResponse.json(
      { received: true, eventType: payload?.event ?? "unknown" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
