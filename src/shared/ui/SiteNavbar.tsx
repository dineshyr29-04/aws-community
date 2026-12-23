"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { APP_CONFIG } from "@/shared/config/env";
import { ConferenceTile } from "@/features/public-site/components/ConferenceIcons";

const LINKS = [
  { href: "/#agenda", label: "Agenda" },
  { href: "/#speakers", label: "Speakers" },
  { href: "/#faq", label: "Venue & FAQ" },
  { href: "/my-event", label: "My Event" },
  { href: "/coupons", label: "Food Coupon" },
  { href: "/poster", label: "Poster" },
];

export function SiteNavbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0c0d10]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-[#f4f1ea]"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          <ConferenceTile icon="aperture" accent="vermilion" size="xs" />
          <span>{APP_CONFIG.shortName}</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          {LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  active
                    ? "font-semibold text-[#ff4d2d]"
                    : "text-[#f4f1ea]/75 hover:text-[#f4f1ea]"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/auth"
            className="text-xs font-medium text-[#f4f1ea]/75 hover:text-[#f4f1ea]"
          >
            Sign in
          </Link>
          <Link
            href="/tickets"
            className="rounded-full bg-[#ff4d2d] px-4 py-2 text-xs font-semibold text-[#0c0d10] transition-colors hover:bg-[#ff6245]"
          >
            Get Pass
          </Link>
        </div>
      </div>
    </header>
  );
}
