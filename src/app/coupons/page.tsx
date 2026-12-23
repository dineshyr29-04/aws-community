import { redirect } from "next/navigation";
import { getServerSession } from "@/shared/auth/session";
import { MOCK_CONFIRMED_BOOKING } from "@/shared/db/mock";
import { CouponCard } from "@/features/coupon";

export default async function CouponsPage() {
  const session = await getServerSession();
  if (!session) {
    redirect("/auth?next=/coupons");
  }

  return (
    <div className="mx-auto max-w-xl space-y-6 px-4 py-16">
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-[#9aa4b2]">
          FOOD COUPON · {session.campusId}
        </span>
        <h1 className="mt-1 text-3xl font-bold text-white">
          Your Snack Kit Coupon
        </h1>
        <p className="mt-2 text-sm text-[#c9d1d9]">
          Present this code at the food counter on event day. Only one
          redemption is permitted per Student Pass.
        </p>
      </div>

      <CouponCard
        bookingId={MOCK_CONFIRMED_BOOKING.id}
        bookingStatus={MOCK_CONFIRMED_BOOKING.status}
      />
    </div>
  );
}
