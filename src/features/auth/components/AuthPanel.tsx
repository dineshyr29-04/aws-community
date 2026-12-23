"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FeatureCard } from "@/shared/ui/Card";

export function AuthPanel() {
  const router = useRouter();
  const params = useSearchParams();
  const nextPath = params.get("next") || "/my-event";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [campusId, setCampusId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, campusId }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign-in failed.");
        return;
      }

      router.push(nextPath);
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <FeatureCard kicker="ATTENDEE SIGN IN" title="Access your event hub">
        <p className="text-sm leading-relaxed text-[#9aa4b2]">
          Sign in with your full name, email, and Campus ID. Use the exact
          same email on KonfHub checkout so your pass syncs automatically.
        </p>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded-lg border border-[#ff4d2d]/40 bg-[#ff4d2d]/10 p-3 text-xs text-[#ffb4a6]"
          >
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="auth-name"
              className="mb-1 block text-xs text-[#c9d1d9]"
            >
              Full Name
            </label>
            <input
              id="auth-name"
              type="text"
              required
              minLength={2}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Dinesh Y."
              className="w-full rounded-lg border border-white/15 bg-black px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          <div>
            <label
              htmlFor="auth-email"
              className="mb-1 block text-xs text-[#c9d1d9]"
            >
              Email Address
            </label>
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.edu"
              className="w-full rounded-lg border border-white/15 bg-black px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          <div>
            <label
              htmlFor="auth-campus-id"
              className="mb-1 block text-xs text-[#c9d1d9]"
            >
              Campus ID
            </label>
            <input
              id="auth-campus-id"
              type="text"
              required
              minLength={4}
              value={campusId}
              onChange={(e) => setCampusId(e.target.value)}
              placeholder="4YU23CS001"
              className="w-full rounded-lg border border-white/15 bg-black px-3.5 py-2.5 font-mono text-sm uppercase text-white"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#ff4d2d] px-4 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#ff6245] disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Continue"}
          </button>
        </form>
      </FeatureCard>
    </div>
  );
}
