"use client";

import React from "react";
import Link from "next/link";
import { APP_CONFIG } from "@/shared/config/env";
import { FeatureCard } from "@/shared/ui/Card";
import type { AttendeeSession } from "@/shared/auth/session";

export function TicketsPanel({ session }: { session: AttendeeSession }) {
  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 py-16">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#11151d] px-4 py-3 text-xs">
        <span className="text-[#c9d1d9]">
          Signed in as <strong className="text-white">{session.fullName}</strong>{" "}
          ({session.email})
        </span>
        <span className="font-mono text-[#a6ff4d]">{session.campusId}</span>
      </div>

      <FeatureCard
        kicker="TICKETS · STUDENT PASS"
        title={`${APP_CONFIG.eventName} — Student Pass`}
      >
        <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
          <span className="text-3xl font-bold text-white">
            ₹{APP_CONFIG.ticketPriceInr}
          </span>
          <span className="font-mono text-xs text-emerald-400">
            Limit: {APP_CONFIG.seatLimit} students
          </span>
        </div>

        <ul className="mt-4 space-y-2 text-sm text-[#c9d1d9]">
          <li>• Full-day event entry ({APP_CONFIG.tentativeDate})</li>
          <li>• Snack kit (via My Event food coupon)</li>
          <li>• Goodie kit &amp; official event ID card (lunch self-arranged)</li>
        </ul>

        <p className="mt-4 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
          Use <strong>{session.email}</strong> on KonfHub checkout so your
          Welcome Pass, snack coupon, and LinkedIn poster unlock automatically.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={APP_CONFIG.konfhubCheckoutUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[#ff4d2d] px-6 py-2.5 text-sm font-semibold text-black"
          >
            Book on KonfHub
          </a>
          <Link
            href="/my-event"
            className="rounded-full border border-white/15 px-6 py-2.5 text-sm font-semibold text-white"
          >
            Go to My Event
          </Link>
        </div>
      </FeatureCard>
    </div>
  );
}
