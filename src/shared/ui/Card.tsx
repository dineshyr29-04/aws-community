import React from "react";

export function FeatureCard({
  title,
  kicker,
  children,
}: {
  title: string;
  kicker?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-white/10 bg-[#11151d] p-6">
      {kicker && (
        <span className="font-mono text-xs uppercase tracking-widest text-[#9aa4b2]">
          {kicker}
        </span>
      )}
      <h2 className="mt-1 text-xl font-semibold text-white">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}
