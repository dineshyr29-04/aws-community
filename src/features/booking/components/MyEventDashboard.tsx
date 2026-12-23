"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MOCK_CONFIRMED_BOOKING } from "@/shared/db/mock";
import { FeatureCard } from "@/shared/ui/Card";
import { CouponCard } from "@/features/coupon";
import type { AttendeeSession } from "@/shared/auth/session";

export function MyEventDashboard({ session }: { session: AttendeeSession }) {
  const router = useRouter();
  const booking = MOCK_CONFIRMED_BOOKING;

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/auth");
    router.refresh();
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#9aa4b2]">
            ATTENDEE HUB · {session.campusId}
          </span>
          <h1 className="mt-1 text-3xl font-bold text-white">
            Welcome, {session.fullName}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs uppercase text-emerald-400">
            Status: {booking.status}
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full border border-white/15 px-3.5 py-1 text-xs text-[#c9d1d9] hover:text-white"
          >
            Sign out
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <FeatureCard kicker="WELCOME PASS" title={session.fullName}>
          <p className="text-sm text-[#c9d1d9]">
            KonfHub sends your official entry ticket by email. Please check your
            inbox. Venue staff scan the KonfHub QR at check-in.
          </p>
          <dl className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs">
            <div className="flex justify-between">
              <dt className="text-[#9aa4b2]">Email</dt>
              <dd className="font-medium text-white">{session.email}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#9aa4b2]">Campus ID</dt>
              <dd className="font-mono text-[#a6ff4d]">{session.campusId}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#9aa4b2]">Ticket Type</dt>
              <dd className="font-medium text-white">{booking.ticketType}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#9aa4b2]">Verified Amount</dt>
              <dd className="font-medium text-white">
                ₹{booking.verifiedAmountInr}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#9aa4b2]">Booking Ref</dt>
              <dd className="font-mono text-white">{booking.bookingRef}</dd>
            </div>
          </dl>
        </FeatureCard>

        <CouponCard bookingId={booking.id} bookingStatus={booking.status} />
      </div>

      <FeatureCard kicker="LINKEDIN POSTER" title="Share your attendance">
        <p className="text-sm text-[#c9d1d9]">
          Generate your fixed 1080×1350 Community Day poster and copyable
          LinkedIn caption.
        </p>
        <Link
          href="/poster"
          className="mt-4 inline-flex rounded-full bg-[#ff4d2d] px-5 py-2.5 text-sm font-semibold text-black"
        >
          Open Poster Studio
        </Link>
      </FeatureCard>
    </div>
  );
}
