import React from "react";
import { APP_CONFIG } from "@/shared/config/env";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 space-y-4">
      <h1 className="text-3xl font-bold text-white">Privacy Policy</h1>
      <p className="text-sm leading-relaxed text-[#c9d1d9]">
        {APP_CONFIG.eventName} collects only the minimum attendee details
        required to verify your KonfHub booking, issue your Welcome Pass and
        snack coupon, and support event-day check-in.
      </p>
    </div>
  );
}
