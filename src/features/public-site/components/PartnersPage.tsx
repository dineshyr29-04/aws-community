import React from "react";
import { PARTNERS } from "@/content/event";
import { ConferenceTile } from "./ConferenceIcons";

export function PartnersPage() {
  return (
    <section className="min-h-[82vh] bg-[#0c0d10] py-20 text-[#f4f1ea] sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-widest text-[#f4f1ea]/55">
            ORGANISERS &amp; PARTNERS
          </span>
          <h1
            className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Built with the campus ecosystem.
          </h1>
          <p className="mt-3 text-base text-[#f4f1ea]/70">
            Approved community partners, hosts, and student groups powering AWS
            Student Community Day Mangaluru.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {PARTNERS.map((p, idx) => (
            <div
              key={p.id}
              className="flex items-center gap-5 rounded-2xl border border-white/15 bg-[#15171d] p-7"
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
                <h2 className="mt-1 text-lg font-semibold text-[#f4f1ea]">
                  {p.name}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
