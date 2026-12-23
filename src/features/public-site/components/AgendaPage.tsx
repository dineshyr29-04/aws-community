"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Ticket } from "lucide-react";
import { AGENDA_SESSIONS } from "@/content/event";
import { ConferenceTile } from "./ConferenceIcons";

const TYPES = ["All", "Keynote", "Workshop", "Break"] as const;

export function AgendaPage() {
  const [filter, setFilter] = useState<string>("All");
  const visible =
    filter === "All"
      ? AGENDA_SESSIONS
      : AGENDA_SESSIONS.filter((s) => s.type === filter);

  return (
    <section className="min-h-[82vh] bg-[#f4f1ea] py-20 text-[#0c0d10] sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#0c0d10]/60">
              AGENDA (IST)
            </span>
            <h1
              className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              One day. Built for shipping.
            </h1>
          </div>
          <Link
            href="/tickets"
            className="inline-flex items-center gap-2 rounded-full bg-[#ff4d2d] px-6 py-3 text-sm font-semibold text-[#0c0d10]"
          >
            <Ticket className="h-4 w-4" />
            <span>Get Student Pass</span>
          </Link>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                filter === t
                  ? "border-[#0c0d10] bg-[#0c0d10] text-[#f4f1ea]"
                  : "border-[#0c0d10]/20 text-[#0c0d10]/70 hover:border-[#0c0d10]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="border-t border-[#0c0d10]/15">
          {visible.map((session, i) => (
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
                <h2
                  className="mt-0.5 text-lg font-bold"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {session.title}
                </h2>
                <p className="text-sm text-[#0c0d10]/65">{session.speaker}</p>
              </div>

              <span className="font-mono text-xs text-[#0c0d10]/70">
                {session.room}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
