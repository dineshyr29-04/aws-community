import React from "react";
import { FeatureCard } from "@/shared/ui/Card";

export function StaffOverview() {
  const metrics = [
    { label: "Verified Registrations", value: "1 (Mock)" },
    { label: "Sync Issues", value: "0" },
    { label: "Snacks Redeemed", value: "0" },
  ];

  return (
    <div className="mx-auto max-w-4xl py-16 px-4">
      <FeatureCard kicker="EVENT LEAD OVERVIEW" title="Operations Summary">
        <div className="grid gap-4 sm:grid-cols-3">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-lg border border-white/10 bg-black p-4"
            >
              <span className="font-mono text-xs text-[#9aa4b2]">
                {m.label}
              </span>
              <div className="mt-1 text-2xl font-bold text-white">
                {m.value}
              </div>
            </div>
          ))}
        </div>
      </FeatureCard>
    </div>
  );
}
