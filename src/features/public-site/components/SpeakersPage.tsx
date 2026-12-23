import React from "react";
import { SPEAKERS } from "@/content/event";
import { ConferenceTile } from "./ConferenceIcons";

export function SpeakersPage() {
  return (
    <section className="min-h-[82vh] bg-[#0c0d10] py-20 text-[#f4f1ea] sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-widest text-[#f4f1ea]/55">
            SPEAKERS &amp; MENTORS
          </span>
          <h1
            className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Practitioners on stage.
          </h1>
          <p className="mt-3 text-base text-[#f4f1ea]/70">
            Cloud architects, AWS Community Builders, and industry engineers
            sharing practical lessons.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {SPEAKERS.map((spk) => (
            <article
              key={spk.id}
              className="rounded-2xl border border-white/15 bg-[#15171d] p-8"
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
              <h2
                className="text-xl font-bold"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {spk.name}
              </h2>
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
    </section>
  );
}
