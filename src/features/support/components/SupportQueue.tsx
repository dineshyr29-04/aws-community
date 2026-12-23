import React from "react";
import { FeatureCard } from "@/shared/ui/Card";

export function SupportQueue() {
  return (
    <div className="mx-auto max-w-4xl py-16 px-4">
      <FeatureCard
        kicker="REGISTRATION SUPPORT"
        title="Unmatched & pending KonfHub claims"
      >
        <p className="text-sm text-[#9aa4b2]">
          Queue for resolving email mismatches, delayed webhook deliveries, and
          manual reconciliation against KonfHub records.
        </p>
        <div className="mt-4 rounded-lg border border-white/10 bg-black p-4 font-mono text-xs text-[#c9d1d9]">
          0 unmatched bookings pending.
        </div>
      </FeatureCard>
    </div>
  );
}
