"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, MapPin, Ticket } from "lucide-react";
import { APP_CONFIG } from "@/shared/config/env";
import {
  AGENDA_SESSIONS,
  FAQS,
  PARTNERS,
  SPEAKERS,
} from "@/content/event";
import {
  ConferenceAccent,
  ConferenceIconId,
  ConferenceTile,
} from "./ConferenceIcons";

const EMBLEM_MATRIX: Array<{
  id: ConferenceIconId;
  accent: ConferenceAccent;
  label: string;
}> = [
  { id: "aperture", accent: "vermilion", label: "Keynote" },
  { id: "spark", accent: "mint", label: "GenAI" },
  { id: "matrix", accent: "cobalt", label: "Compute" },
  { id: "velocity", accent: "amber", label: "Serverless" },
  { id: "signal", accent: "violet", label: "Events" },
  { id: "core", accent: "mint", label: "Security" },
  { id: "prism", accent: "vermilion", label: "DevOps" },
  { id: "bridge", accent: "cobalt", label: "Network" },
];

export function PublicHomePage() {
  const [selectedTile, setSelectedTile] = useState<string>("Keynote");
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <div>
      {/* 01 / Hero (Deep Ink + Bright Orange Accent + Spacious Icon Matrix) */}
      <section className="bg-[#0c0d10] py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="space-y-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#15171d] px-4 py-1.5 font-mono text-xs tracking-wider text-[#f4f1ea]/80">
              <span className="h-2 w-2 rounded-full bg-[#ff4d2d]" />
              <span>AWS STUDENT COMMUNITY DAY · MANGALURU</span>
            </div>

            <h1
              className="text-4xl font-extrabold leading-[0.98] tracking-tight text-[#f4f1ea] sm:text-6xl"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              One day of
              <br />
              <span className="text-[#ff4d2d]">cloud builders.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#f4f1ea]/70 sm:text-lg">
              {APP_CONFIG.organiser} brings practicing cloud architects,
              hands-on AWS labs, and ~500 student builders together at{" "}
              <span className="text-[#f4f1ea]">{APP_CONFIG.venue}</span>.
            </p>

            <div className="flex flex-wrap gap-6 font-mono text-xs text-[#f4f1ea]/90">
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#ff4d2d]" />
                {APP_CONFIG.tentativeDate}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#ff4d2d]" />
                Deralakatte Campus
              </span>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/tickets"
                className="inline-flex items-center gap-2 rounded-full bg-[#ff4d2d] px-7 py-3.5 text-sm font-semibold text-[#0c0d10] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#ff6245]"
              >
                <Ticket className="h-4 w-4" />
                <span>Get Student Pass (₹{APP_CONFIG.ticketPriceInr})</span>
              </Link>
              <Link
                href="/my-event"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-[#f4f1ea] transition-colors hover:border-white"
              >
                <span>My Event Hub</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Interactive 8-Tile Conference Icon Matrix */}
          <div className="rounded-2xl border border-white/15 bg-[#15171d] p-7">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-[#f4f1ea]/60">
                CONFERENCE TRACKS
              </span>
              <span className="rounded-full border border-[#a6ff4d]/40 bg-[#a6ff4d]/10 px-3 py-1 font-mono text-xs text-[#a6ff4d]">
                {selectedTile}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {EMBLEM_MATRIX.map((tile) => {
                const active = selectedTile === tile.label;
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onMouseEnter={() => setSelectedTile(tile.label)}
                    onClick={() => setSelectedTile(tile.label)}
                    className={`flex flex-col items-center gap-2.5 rounded-xl border px-2 py-4 transition-all duration-200 ${
                      active
                        ? "border-white bg-[#0c0d10] -translate-y-0.5"
                        : "border-white/10 bg-[#0c0d10]/80 hover:border-white/40"
                    }`}
                  >
                    <ConferenceTile
                      icon={tile.id}
                      accent={tile.accent}
                      size="lg"
                      interactive
                    />
                    <span className="font-mono text-[11px] text-[#f4f1ea]/75">
                      {tile.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-5 font-mono text-xs text-[#f4f1ea]/55">
              Entry + Snack Kit + Goodie Kit &amp; Event ID Card included.
            </p>
          </div>
        </div>
      </section>

      {/* Bright Orange Ticker */}
      <div
        className="overflow-hidden border-y border-white/10 bg-[#ff4d2d] py-3 text-[#0c0d10]"
        aria-hidden="true"
      >
        <div className="conf-ticker-track font-mono text-xs font-semibold tracking-[0.16em]">
          {[
            "KEYNOTES",
            "SERVERLESS LABS",
            "GENAI ON AWS",
            "STUDENT PASS ₹399",
            "BUILDER EXPO",
            "KEYNOTES",
            "SERVERLESS LABS",
            "GENAI ON AWS",
            "STUDENT PASS ₹399",
            "BUILDER EXPO",
          ].map((word, idx) => (
            <span key={idx}>
              {word} <span className="ml-5 opacity-45">/</span>
            </span>
          ))}
        </div>
      </div>

      {/* 02 / Bright Warm Bone Band — IST Agenda */}
      <section id="agenda" className="bg-[#f4f1ea] py-20 text-[#0c0d10] sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#0c0d10]/60">
                02 / AGENDA (IST)
              </span>
              <h2
                className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                One day. Built for shipping.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#0c0d10]/70">
              All session times in IST. Full confirmed speaker schedule will be
              published prior to event day.
            </p>
          </div>

          <div className="border-t border-[#0c0d10]/15">
            {AGENDA_SESSIONS.map((session, i) => (
              <article
                key={session.id}
                className="grid items-center gap-5 border-b border-[#0c0d10]/15 py-6 sm:grid-cols-[120px_48px_1fr_auto]"
              >
                <span className="font-mono text-sm font-semibold text-[#ff4d2d]">
                  {session.timeIst}
                </span>

                <ConferenceTile
                  icon={i === 0 ? "matrix" : i === 1 ? "aperture" : "velocity"}
                  accent={i === 0 ? "cobalt" : i === 1 ? "vermilion" : "amber"}
                  size="sm"
                  interactive
                />

                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#0c0d10]/55">
                    {session.type}
                  </span>
                  <h3
                    className="mt-0.5 text-lg font-bold"
                    style={{ fontFamily: "Syne, sans-serif" }}
                  >
                    {session.title}
                  </h3>
                  <p className="text-sm text-[#0c0d10]/65">
                    {session.speaker}
                  </p>
                </div>

                <span className="font-mono text-xs text-[#0c0d10]/70">
                  {session.room}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / Speakers & Partners (Deep Ink Band) */}
      <section id="speakers" className="bg-[#0c0d10] py-20 text-[#f4f1ea] sm:py-28">
        <div className="mx-auto max-w-6xl space-y-20 px-6">
          <div>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[#f4f1ea]/55">
                  03 / SPEAKERS
                </span>
                <h2
                  className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  Practitioners on stage.
                </h2>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {SPEAKERS.map((spk) => (
                <article
                  key={spk.id}
                  className="rounded-2xl border border-white/15 bg-[#15171d] p-7"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <ConferenceTile
                      icon="spark"
                      accent="mint"
                      size="md"
                      interactive
                    />
                    <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-xs text-[#f4f1ea]/70">
                      {spk.organization}
                    </span>
                  </div>
                  <h3
                    className="text-xl font-bold"
                    style={{ fontFamily: "Syne, sans-serif" }}
                  >
                    {spk.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#ff4d2d]">
                    {spk.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#f4f1ea]/70">
                    {spk.bio}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Partners */}
          <div id="partners" className="border-t border-white/10 pt-16">
            <span className="font-mono text-xs uppercase tracking-widest text-[#f4f1ea]/55">
              04 / ORGANISERS &amp; PARTNERS
            </span>
            <h2
              className="mt-2 mb-8 text-2xl font-extrabold tracking-tight sm:text-4xl"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Built with the campus ecosystem.
            </h2>

            <div className="grid gap-6 sm:grid-cols-2">
              {PARTNERS.map((p, idx) => (
                <div
                  key={p.id}
                  className="flex items-center gap-5 rounded-2xl border border-white/15 bg-[#15171d] p-6"
                >
                  <ConferenceTile
                    icon={idx === 0 ? "aperture" : "bridge"}
                    accent={idx === 0 ? "vermilion" : "cobalt"}
                    size="md"
                  />
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-[#a6ff4d]">
                      {p.role}
                    </span>
                    <h3 className="mt-1 text-base font-semibold text-[#f4f1ea]">
                      {p.name}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 / Bright Warm Bone Band — Venue & FAQ */}
      <section id="faq" className="bg-[#f4f1ea] py-20 text-[#0c0d10] sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#0c0d10]/60">
              05 / VENUE &amp; FAQ
            </span>
            <h2
              className="text-3xl font-extrabold tracking-tight sm:text-5xl"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Before you arrive.
            </h2>
            <p className="text-sm leading-relaxed text-[#0c0d10]/70">
              {APP_CONFIG.venue}. Lunch is self-arranged; snack kit and goodie
              kit are included with your Student Pass.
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

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0c0d10] py-12 text-xs text-[#f4f1ea]/65">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6">
          <div className="flex items-center gap-3">
            <ConferenceTile icon="aperture" accent="vermilion" size="sm" />
            <div>
              <strong className="block text-sm text-[#f4f1ea]">
                {APP_CONFIG.eventName}
              </strong>
              <span>{APP_CONFIG.organiser}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            <Link href="/tickets" className="hover:text-[#f4f1ea]">
              Tickets
            </Link>
            <Link href="/my-event" className="hover:text-[#f4f1ea]">
              My Event
            </Link>
            <Link href="/poster" className="hover:text-[#f4f1ea]">
              Poster Studio
            </Link>
            <Link href="/privacy" className="hover:text-[#f4f1ea]">
              Privacy
            </Link>
            <Link href="/refund-policy" className="hover:text-[#f4f1ea]">
              Refund Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
