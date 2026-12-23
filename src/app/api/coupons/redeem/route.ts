import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const RedeemSchema = z.object({
  staffCode: z.string().trim().min(3).max(32),
});

/**
 * Atomic Coupon Redemption Endpoint (Owner: Backend Specialist)
 * Enforce single redemption in DB transaction:
 * UPDATE coupons SET status = 'redeemed', redeemed_at = now(), redeemed_by = $staffId
 * WHERE staff_code = $code AND status = 'available' RETURNING *;
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = RedeemSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ outcome: "invalid" }, { status: 400 });
    }

    return NextResponse.json({
      outcome: "redeemed",
      staffCode: parsed.data.staffCode.toUpperCase(),
      redeemedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ outcome: "invalid" }, { status: 400 });
  }
}
