"use client";

import React, { useEffect, useState } from "react";

const BENEFITS = [
  {
    figure: "$549",
    unit: "1-YEAR PASS",
    title: "AWS Skill Builder",
    detail: "Full annual subscription to 600+ cloud labs, courses, and exam prep.",
  },
  {
    figure: "$25",
    unit: "CLOUD CREDITS",
    title: "AWS Console & Builder Group",
    detail: "Deploy serverless workflows, AI agents, and Buildathon projects.",
  },
  {
    figure: "100%",
    unit: "STREAK VOUCHER",
    title: "AWS Certification",
    detail: "Official exam voucher unlocked by completing tasks & maintaining your streak.",
  },
  {
    figure: "SWAG",
    unit: "OFFICIAL KIT",
    title: "Builder Merchandise",
    detail: "AWS Mug, Pen, Sticker Pack, Official ID Card & Lanyard.",
  },
];

export default function PerksScreen() {
  const [active, setActive] = useState<number>(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % BENEFITS.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative w-full h-full bg-[#050505] text-white overflow-hidden flex flex-col justify-between px-14 py-12 select-none">
      {/* Subtle Ambient Accent */}
      <div className="absolute -top-32 right-0 w-[620px] h-[620px] rounded-full bg-[#FF00D4]/12 blur-[170px] pointer-events-none animate-orb-drift" />
      <div className="absolute -bottom-40 left-0 w-[560px] h-[560px] rounded-full bg-[#6C00FF]/14 blur-[170px] pointer-events-none animate-orb-drift-slow" />

      {/* Top Strip */}
      <header className="relative z-10 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-white/55 border-b border-white/15 pb-5">
        <span>AWS re<span className="text-[#FF2D87]">:</span>Invent · LPU 2026</span>
        <span className="font-mono">BUILDER BENEFITS &amp; CREDITS</span>
      </header>

      {/* Editorial Headline */}
      <section className="relative z-10 mt-6">
        <p className="text-xs uppercase tracking-[0.24em] text-[#FF2D87] font-semibold mb-3">
          Included For Attendees
        </p>
        <h1 className="text-5xl md:text-6xl font-light tracking-[-0.045em] leading-[1.0] text-white max-w-4xl">
          Learn on AWS. Build in production.{" "}
          <span className="text-white/45">Keep your streak alive.</span>
        </h1>
      </section>

      {/* 4-Column Hairline Ledger */}
      <section className="relative z-10 grid grid-cols-1 md:grid-cols-4 border-t border-b border-white/15 py-10 my-auto">
        {BENEFITS.map((item, idx) => {
          const isCurrent = idx === active;
          return (
            <div
              key={item.title}
              className={`flex flex-col justify-between pr-6 transition-opacity duration-700 ${
                idx > 0 ? "md:border-l md:border-white/15 md:pl-8" : ""
              } ${isCurrent ? "opacity-100" : "opacity-55"}`}
            >
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#FF2D87] mb-4">
                  {item.unit}
                </p>
                <div
                  className={`text-5xl md:text-6xl font-light tracking-[-0.04em] mb-4 ${
                    isCurrent
                      ? "text-transparent bg-clip-text bg-gradient-to-r from-[#FF00D4] to-[#8B5CFF]"
                      : "text-white"
                  }`}
                >
                  {item.figure}
                </div>
                <h2 className="text-xl font-normal text-white tracking-tight">
                  {item.title}
                </h2>
              </div>
              <p className="text-xs md:text-sm text-white/60 mt-4 leading-relaxed">
                {item.detail}
              </p>
            </div>
          );
        })}
      </section>

      {/* Clean Footer */}
      <footer className="relative z-10 flex items-center justify-between text-xs text-white/45 font-mono">
        <span>GOODIES DISTRIBUTION · 04 DEC · 4:00–5:00 PM</span>
        <span>AMAZON WEB SERVICES CERTIFICATION VOUCHERS</span>
      </footer>
    </div>
  );
}
