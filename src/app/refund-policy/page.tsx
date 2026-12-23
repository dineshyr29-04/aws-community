import React from "react";
import { APP_CONFIG } from "@/shared/config/env";

export default function RefundPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 space-y-4">
      <h1 className="text-3xl font-bold text-white">
        Cancellation &amp; Refund Policy
      </h1>
      <p className="text-sm leading-relaxed text-[#c9d1d9]">
        Ticket payments and refunds for {APP_CONFIG.eventName} are processed
        through KonfHub. When a booking is cancelled or refunded on KonfHub,
        associated unused snack coupons are automatically invalidated.
      </p>
    </div>
  );
}
