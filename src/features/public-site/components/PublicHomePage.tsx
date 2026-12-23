import React from "react";
import Link from "next/link";
import { APP_CONFIG } from "@/shared/config/env";
import {
  AGENDA_SESSIONS,
  FAQS,
  PARTNERS,
  SPEAKERS,
} from "@/content/event";

export function PublicHomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 space-y-20">
      {/* Hero */}
      <section className="space-y-6">
        <span className="inline-block rounded-full border border-white/15 bg-[#11151d] px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-[#a6ff4d]">
          {APP_CONFIG.tentativeDate} · {APP_CONFIG.venue}
        </span>

        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
          {APP_CONFIG.eventName}
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-[#c9d1d9] sm:text-lg">
          One-day, in-person student conference organised by{" "}
          {APP_CONFIG.organiser}. Keynotes, hands-on AWS workshops, snack kit,
          and builder expo for ₹{APP_CONFIG.ticketPriceInr}.
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/tickets"
            className="rounded-full bg-[#ff4d2d] px-6 py-3 text-sm font-semibold text-black"
          >
            Get Student Pass (₹{APP_CONFIG.ticketPriceInr})
          </Link>
          <Link
            href="/my-event"
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white"
          >
            My Event Hub
          </Link>
        </div>
      </section>

      {/* Agenda (IST) */}
      <section id="agenda" className="space-y-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#9aa4b2]">
            AGENDA (IST)
          </span>
          <h2 className="mt-1 text-2xl font-bold text-white">Day Schedule</h2>
        </div>

        <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#11151d]">
          {AGENDA_SESSIONS.map((s) => (
            <div
              key={s.id}
              className="grid gap-3 p-5 sm:grid-cols-[120px_1fr_auto] sm:items-center"
            >
              <span className="font-mono text-sm font-semibold text-[#ff4d2d]">
                {s.timeIst}
              </span>
              <div>
                <h3 className="text-base font-semibold text-white">
                  {s.title}
                </h3>
                <p className="text-xs text-[#9aa4b2]">
                  {s.type} · {s.speaker}
                </p>
              </div>
              <span className="font-mono text-xs text-[#c9d1d9]">{s.room}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Speakers */}
      <section id="speakers" className="space-y-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#9aa4b2]">
            SPEAKERS
          </span>
          <h2 className="mt-1 text-2xl font-bold text-white">
            Featured Voices
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {SPEAKERS.map((spk) => (
            <article
              key={spk.id}
              className="rounded-xl border border-white/10 bg-[#11151d] p-6"
            >
              <h3 className="text-lg font-semibold text-white">{spk.name}</h3>
              <p className="font-mono text-xs text-[#a6ff4d]">
                {spk.role} · {spk.organization}
              </p>
              <p className="mt-2 text-sm text-[#c9d1d9]">{spk.bio}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section id="partners" className="space-y-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#9aa4b2]">
            PARTNERS &amp; HOST
          </span>
          <h2 className="mt-1 text-2xl font-bold text-white">
            Organisers &amp; Supporters
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {PARTNERS.map((p) => (
            <div
              key={p.id}
              className="rounded-xl border border-white/10 bg-[#11151d] p-5"
            >
              <span className="font-mono text-xs text-[#9aa4b2]">{p.role}</span>
              <h3 className="mt-1 text-base font-semibold text-white">
                {p.name}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="space-y-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#9aa4b2]">
            FAQ
          </span>
          <h2 className="mt-1 text-2xl font-bold text-white">
            Attendee Questions
          </h2>
        </div>
        <div className="space-y-3">
          {FAQS.map((f) => (
            <div
              key={f.id}
              className="rounded-xl border border-white/10 bg-[#11151d] p-5"
            >
              <h3 className="text-base font-semibold text-white">
                {f.question}
              </h3>
              <p className="mt-2 text-sm text-[#c9d1d9]">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 pt-8 text-xs text-[#9aa4b2]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span>© 2027 {APP_CONFIG.eventName}</span>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/refund-policy" className="hover:text-white">
              Refund Policy
            </Link>
            <Link href="/staff/overview" className="hover:text-white">
              Staff Portal
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
