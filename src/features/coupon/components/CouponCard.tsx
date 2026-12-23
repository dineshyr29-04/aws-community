"use client";

import React from "react";
import { FeatureCard } from "@/shared/ui/Card";
import type { BookingStatus } from "@/shared/db/mock";

export function CouponCard({
  bookingId,
  bookingStatus,
}: {
  bookingId: string;
  bookingStatus: BookingStatus;
}) {
  const unlocked = bookingStatus === "confirmed";
  const staffCode = `SNK-${bookingId.slice(-4).toUpperCase()}`;

  return (
    <FeatureCard kicker="FOOD COUPON" title="Snack Kit Coupon">
      {unlocked ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-lg border border-dashed border-white/20 bg-black p-4">
            <div>
              <span className="font-mono text-xs text-[#9aa4b2]">
                STAFF CODE
              </span>
              <div className="font-mono text-xl font-bold text-[#a6ff4d]">
                {staffCode}
              </div>
            </div>
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-xs text-emerald-400">
              Available
            </span>
          </div>
          <p className="text-xs text-[#9aa4b2]">
            Show this code at the snack counter. One-time redemption enforced on
            the server.
          </p>
        </div>
      ) : (
        <p className="text-sm text-[#9aa4b2]">
          Coupon unlocks once your Student Pass booking is confirmed.
        </p>
      )}
    </FeatureCard>
  );
}
