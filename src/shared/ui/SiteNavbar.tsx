"use client";

import React from "react";
import Link from "next/link";
import { APP_CONFIG } from "@/shared/config/env";

export function SiteNavbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0d12]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4">
        <Link href="/" className="text-sm font-bold tracking-tight text-white">
          {APP_CONFIG.shortName}
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-[#c9d1d9] md:flex">
          <Link href="/#agenda" className="hover:text-white">
            Agenda
          </Link>
          <Link href="/#speakers" className="hover:text-white">
            Speakers
          </Link>
          <Link href="/my-event" className="hover:text-white">
            My Event
          </Link>
          <Link href="/poster" className="hover:text-white">
            Poster
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/auth"
            className="text-xs font-medium text-[#c9d1d9] hover:text-white"
          >
            Sign in
          </Link>
          <Link
            href="/tickets"
            className="rounded-full bg-[#ff4d2d] px-4 py-2 text-xs font-semibold text-black"
          >
            Get Pass
          </Link>
        </div>
      </div>
    </header>
  );
}
