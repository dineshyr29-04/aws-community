"use client";

import React, { useEffect, useRef, useState } from "react";
import { APP_CONFIG } from "@/shared/config/env";
import { MOCK_CONFIRMED_BOOKING } from "@/shared/db/mock";
import { FeatureCard } from "@/shared/ui/Card";

export function PosterGenerator() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [name, setName] = useState(MOCK_CONFIRMED_BOOKING.userName);
  const [designation, setDesignation] = useState(
    MOCK_CONFIRMED_BOOKING.designation
  );
  const [college, setCollege] = useState(MOCK_CONFIRMED_BOOKING.college);
  const [copied, setCopied] = useState(false);

  const caption = `Excited to attend ${APP_CONFIG.eventName} on ${APP_CONFIG.tentativeDate} at ${APP_CONFIG.venue}! Looking forward to learning cloud architecture and connecting with fellow builders. #AWS #AWSSCDMangaluru #CloudBuilders`;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 1080;
    const H = 1350;

    // Background
    ctx.fillStyle = "#0b0d12";
    ctx.fillRect(0, 0, W, H);

    // Architectural border
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = 4;
    ctx.strokeRect(48, 48, W - 96, H - 96);

    // Accent bar
    ctx.fillStyle = "#ff4d2d";
    ctx.fillRect(96, 110, 120, 10);

    // Header
    ctx.fillStyle = "#f4f1ea";
    ctx.font = "bold 56px sans-serif";
    ctx.fillText("AWS STUDENT", 96, 210);
    ctx.fillText("COMMUNITY DAY", 96, 278);
    ctx.fillStyle = "#ff4d2d";
    ctx.fillText("MANGALURU", 96, 346);

    // Event meta
    ctx.fillStyle = "#9aa4b2";
    ctx.font = "28px monospace";
    ctx.fillText(`${APP_CONFIG.tentativeDate} · YENEPOYA UNIVERSITY`, 96, 420);

    // Attendee block (public details only — no email, booking ref, or QR)
    ctx.fillStyle = "#151922";
    ctx.fillRect(96, 560, W - 192, 420);

    ctx.fillStyle = "#a6ff4d";
    ctx.font = "26px monospace";
    ctx.fillText("I'M ATTENDING AS", 140, 635);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 58px sans-serif";
    ctx.fillText(name.slice(0, 26) || "Student Builder", 140, 730, W - 280);

    ctx.fillStyle = "#c9d1d9";
    ctx.font = "34px sans-serif";
    ctx.fillText(designation.slice(0, 40) || "Attendee", 140, 800, W - 280);

    ctx.fillStyle = "#9aa4b2";
    ctx.font = "30px sans-serif";
    ctx.fillText(college.slice(0, 46) || "Campus Builder", 140, 870, W - 280);

    // Footer
    ctx.fillStyle = "#9aa4b2";
    ctx.font = "24px monospace";
    ctx.fillText(APP_CONFIG.organiser.toUpperCase(), 96, H - 110);
  }, [name, designation, college]);

  const downloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "aws-scd-mangaluru-poster.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const copyCaption = async () => {
    await navigator.clipboard.writeText(caption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-5xl py-16 px-4">
      <div className="grid gap-8 lg:grid-cols-2">
        <FeatureCard kicker="1080 × 1350 POSTER" title="Customize your card">
          <div className="space-y-4">
            <div>
              <label className="block text-xs text-[#9aa4b2] mb-1">
                Display Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-black px-3.5 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-[#9aa4b2] mb-1">
                Designation / Role
              </label>
              <input
                type="text"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-black px-3.5 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-[#9aa4b2] mb-1">
                College / Organization
              </label>
              <input
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-black px-3.5 py-2 text-sm text-white"
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={downloadPng}
                className="rounded-full bg-[#ff4d2d] px-5 py-2.5 text-sm font-semibold text-black"
              >
                Download PNG
              </button>
              <button
                type="button"
                onClick={copyCaption}
                className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white"
              >
                {copied ? "Caption Copied" : "Copy LinkedIn Caption"}
              </button>
            </div>
          </div>
        </FeatureCard>

        <div className="rounded-xl border border-white/10 bg-[#11151d] p-4">
          <canvas
            ref={canvasRef}
            width={1080}
            height={1350}
            className="h-auto w-full rounded-lg border border-white/10"
          />
        </div>
      </div>
    </div>
  );
}
