"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calendar, MapPin, Ticket } from "lucide-react";
import { APP_CONFIG } from "@/shared/config/env";
import { FAQS } from "@/content/event";

export function VenuePage() {
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section className="min-h-[82vh] bg-[#f4f1ea] py-20 text-[#0c0d10] sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-5">
          <span className="font-mono text-xs uppercase tracking-widest text-[#0c0d10]/60">
            VENUE &amp; FAQ
          </span>
          <h1
            className="text-4xl font-extrabold tracking-tight sm:text-5xl"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Before you arrive.
          </h1>
          <div className="space-y-2 rounded-2xl border border-[#0c0d10]/15 bg-white/60 p-5 text-sm">
            <p className="flex items-center gap-2 font-semibold">
              <MapPin className="h-4 w-4 text-[#ff4d2d]" />
              {APP_CONFIG.venue}
            </p>
            <p className="flex items-center gap-2 text-[#0c0d10]/75">
              <Calendar className="h-4 w-4 text-[#ff4d2d]" />
              {APP_CONFIG.tentativeDate}
            </p>
          </div>
          <p className="text-sm leading-relaxed text-[#0c0d10]/70">
            Lunch is self-arranged; snack kit and goodie kit with your event ID
            card are included with the ₹{APP_CONFIG.ticketPriceInr} Student Pass.
          </p>
          <div className="pt-2">
            <Link
              href="/tickets"
              className="inline-flex items-center gap-2 rounded-full bg-[#0c0d10] px-6 py-3 text-sm font-semibold text-[#f4f1ea]"
            >
              <Ticket className="h-4 w-4 text-[#ff4d2d]" />
              <span>Book Student Pass</span>
            </Link>
          </div>
        </div>

        <div className="divide-y divide-[#0c0d10]/15 border-y border-[#0c0d10]/15">
          {FAQS.map((item) => {
            const isOpen = openFaq === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-bold text-[#0c0d10]"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  <span>{item.question}</span>
                  <span className="font-mono text-lg text-[#ff4d2d]">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm leading-relaxed text-[#0c0d10]/75">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
