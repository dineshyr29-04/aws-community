"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FeatureCard } from "@/shared/ui/Card";

export function AuthPanel() {
  const router = useRouter();
  const params = useSearchParams();
  const nextPath = params.get("next") || "/tickets";
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-md py-16 px-4">
      <FeatureCard kicker="SIGN IN" title="Verify your email to continue">
        <p className="text-sm text-[#9aa4b2]">
          Use the same email you will enter at KonfHub checkout so your booking
          links automatically.
        </p>

        {sent ? (
          <div className="mt-5 space-y-4">
            <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-200">
              Mock verification ready for <strong>{email}</strong>.
            </p>
            <button
              type="button"
              onClick={() => router.push(nextPath)}
              className="w-full rounded-full bg-[#ff4d2d] px-4 py-2.5 text-sm font-semibold text-black"
            >
              Continue to {nextPath}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.edu"
              className="w-full rounded-lg border border-white/15 bg-black px-3.5 py-2.5 text-sm text-white"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-[#ff4d2d] px-4 py-2.5 text-sm font-semibold text-black"
            >
              Send verification link
            </button>
          </form>
        )}
      </FeatureCard>
    </div>
  );
}
