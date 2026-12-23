import React from "react";

export type ConferenceAccent =
  | "vermilion"
  | "cobalt"
  | "mint"
  | "amber"
  | "violet"
  | "ink";

export type ConferenceIconId =
  | "aperture"
  | "spark"
  | "matrix"
  | "signal"
  | "velocity"
  | "core"
  | "prism"
  | "bridge";

export const CONFERENCE_ACCENTS: Record<
  ConferenceAccent,
  { bg: string; fg: string }
> = {
  vermilion: { bg: "#ff4d2d", fg: "#0c0d10" },
  cobalt: { bg: "#246bfd", fg: "#f4f1ea" },
  mint: { bg: "#a6ff4d", fg: "#0c0d10" },
  amber: { bg: "#ff8c1a", fg: "#0c0d10" },
  violet: { bg: "#9d5cff", fg: "#f4f1ea" },
  ink: { bg: "#16181f", fg: "#f4f1ea" },
};

export const COMMUNITY_ICON_SET: Record<
  ConferenceIconId,
  (fg: string) => React.ReactNode
> = {
  aperture: (fg) => (
    <path
      fill={fg}
      d="M10 10h19c0 10.5-8.5 19-19 19V10Zm44 0v19c-10.5 0-19-8.5-19-19h19Zm0 44H35c0-10.5 8.5-19 19-19v19ZM10 54V35c10.5 0 19 8.5 19 19H10Z"
    />
  ),
  spark: (fg) => (
    <path
      fill={fg}
      d="M32 8c2.2 12.8 11.2 21.8 24 24-12.8 2.2-21.8 11.2-24 24-2.2-12.8-11.2-21.8-24-24 12.8-2.2 21.8-11.2 24-24Z"
    />
  ),
  matrix: (fg) => (
    <g fill={fg}>
      <rect x="12" y="12" width="16" height="16" rx="3" />
      <rect x="36" y="12" width="16" height="16" rx="8" />
      <rect x="12" y="36" width="16" height="16" rx="8" />
      <rect x="36" y="36" width="16" height="16" rx="3" />
    </g>
  ),
  signal: (fg) => (
    <g fill="none" stroke={fg} strokeWidth="5.5" strokeLinecap="round">
      <path d="M13 22c5.5-5.5 13.5-5.5 19 0s13.5 5.5 19 0" />
      <path d="M13 33c5.5-5.5 13.5-5.5 19 0s13.5 5.5 19 0" />
      <path d="M13 44c5.5-5.5 13.5-5.5 19 0s13.5 5.5 19 0" />
    </g>
  ),
  velocity: (fg) => (
    <g fill={fg}>
      <path d="M14 48 28 16h8L22 48h-8Z" />
      <path d="M28 48 42 16h8L36 48h-8Z" />
    </g>
  ),
  core: (fg) => (
    <g fill="none" stroke={fg} strokeWidth="5.5">
      <circle cx="32" cy="32" r="18" />
      <circle cx="32" cy="32" r="6.5" fill={fg} stroke="none" />
    </g>
  ),
  prism: (fg) => (
    <path fill={fg} d="M13 14l19 18-19 18V14Zm38 0L32 32l19 18V14Z" />
  ),
  bridge: (fg) => (
    <g fill="none" stroke={fg} strokeWidth="5.5">
      <rect x="11" y="18" width="25" height="15" rx="7.5" />
      <rect x="28" y="31" width="25" height="15" rx="7.5" />
    </g>
  ),
};

export function ConferenceTile({
  icon = "aperture",
  accent = "vermilion",
  size = "md",
  interactive = false,
}: {
  icon?: ConferenceIconId;
  accent?: ConferenceAccent;
  size?: "xs" | "sm" | "md" | "lg";
  interactive?: boolean;
}) {
  const palette = CONFERENCE_ACCENTS[accent] ?? CONFERENCE_ACCENTS.vermilion;
  const sizeClass =
    size === "xs"
      ? "h-6 w-6 rounded-[7px]"
      : size === "sm"
      ? "h-9 w-9 rounded-[10px]"
      : size === "lg"
      ? "h-14 w-14 rounded-[14px]"
      : "h-12 w-12 rounded-[12px]";

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center transition-transform duration-300 ${sizeClass} ${
        interactive ? "hover:-translate-y-0.5 hover:-rotate-3 hover:scale-105" : ""
      }`}
      style={{ backgroundColor: palette.bg }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="h-full w-full block">
        {COMMUNITY_ICON_SET[icon](palette.fg)}
      </svg>
    </span>
  );
}
