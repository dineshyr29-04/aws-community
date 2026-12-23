"use client";

import React, { useState } from "react";
import { FeatureCard } from "@/shared/ui/Card";

export function CouponScanner() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const handleRedeem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setResult(
      code.trim().toUpperCase().startsWith("SNK-")
        ? "Redeemed (mock)"
        : "Invalid code"
    );
  };

  return (
    <div className="mx-auto max-w-md py-16 px-4">
      <FeatureCard kicker="FOOD-COUNTER STAFF" title="Redeem Snack Coupon">
        <form onSubmit={handleRedeem} className="space-y-4">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="SNK-001"
            className="w-full rounded-lg border border-white/15 bg-black px-3.5 py-2.5 font-mono text-sm uppercase text-white"
          />
          <button
            type="submit"
            className="w-full rounded-full bg-[#a6ff4d] px-4 py-2.5 text-sm font-semibold text-black"
          >
            Verify &amp; Redeem
          </button>
        </form>
        {result && (
          <div className="mt-4 rounded-lg border border-white/10 bg-black p-3 font-mono text-sm text-white">
            Result: {result}
          </div>
        )}
      </FeatureCard>
    </div>
  );
}
