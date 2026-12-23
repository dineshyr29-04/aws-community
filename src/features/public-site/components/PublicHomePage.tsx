"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, MapPin, Ticket } from "lucide-react";
import { APP_CONFIG } from "@/shared/config/env";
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

const EXPLORE_PAGES = [
  {
    href: "/agenda",
    kicker: "01 / SCHEDULE",
    title: "IST Agenda",
    desc: "Keynotes, hands-on labs, and builder expo timing.",
    icon: "velocity" as ConferenceIconId,
    accent: "amber" as ConferenceAccent,
  },
  {
    href: "/speakers",
    kicker: "02 / SPEAKERS",
    title: "Speakers & Mentors",
    desc: "Practicing cloud architects and community builders.",
    icon: "spark" as ConferenceIconId,
    accent: "mint" as ConferenceAccent,
  },
  {
    href: "/partners",
    kicker: "03 / ECOSYSTEM",
    title: "Partners & Hosts",
    desc: "Organising group, venue host, and supporters.",
    icon: "bridge" as ConferenceIconId,
    accent: "cobalt" as ConferenceAccent,
  },
  {
    href: "/venue",
    kicker: "04 / LOGISTICS",
    title: "Venue & FAQ",
    desc: "Deralakatte campus info, pass perks, and answers.",
    icon: "aperture" as ConferenceIconId,
    accent: "vermilion" as ConferenceAccent,
  },
];

export function PublicHomePage() {
  const [selectedTile, setSelectedTile] = useState<string>("Keynote");

  return (
    <div>
      {/* Hero */}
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

      {/* Bright Warm Bone Directory of Pages */}
      <section className="bg-[#f4f1ea] py-20 text-[#0c0d10] sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10">
            <span className="font-mono text-xs uppercase tracking-widest text-[#0c0d10]/60">
              EXPLORE THE EVENT
            </span>
            <h2
              className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Everything in its own space.
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXPLORE_PAGES.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-[#0c0d10]/15 bg-white/75 p-6 transition-transform duration-200 hover:-translate-y-1 hover:border-[#0c0d10]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#0c0d10]/55">
                      {item.kicker}
                    </span>
                    <ConferenceTile
                      icon={item.icon}
                      accent={item.accent}
                      size="sm"
                      interactive
                    />
                  </div>
                  <h3
                    className="mt-5 text-xl font-bold"
                    style={{ fontFamily: "Syne, sans-serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#0c0d10]/70">{item.desc}</p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#ff4d2d]">
                  <span>Open page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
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
            <Link href="/agenda" className="hover:text-[#f4f1ea]">
              Agenda
            </Link>
            <Link href="/speakers" className="hover:text-[#f4f1ea]">
              Speakers
            </Link>
            <Link href="/partners" className="hover:text-[#f4f1ea]">
              Partners
            </Link>
            <Link href="/venue" className="hover:text-[#f4f1ea]">
              Venue &amp; FAQ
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
