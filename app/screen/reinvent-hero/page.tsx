"use client";

import React, { useEffect, useState } from "react";

const PILLARS = [
  { num: "01", label: "HEAR", desc: "Keynotes & official re:Invent announcements" },
  { num: "02", label: "BUILD", desc: "Parallel workshops & MLH Hack Days" },
  { num: "03", label: "CONNECT", desc: "AWS Student Builder Group · LPU" },
];

export default function ReinventHeroScreen() {
  const [clock, setClock] = useState<string>("");

  useEffect(() => {
    const tick = () => {
      setClock(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative w-full h-full bg-black text-white overflow-hidden flex flex-col justify-between px-14 py-12 select-none">
      {/* Cinematic Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none"
      >
        <source src="https://static.awslpu.in/reinvent-video-loop" type="video/mp4" />
      </video>

      {/* Editorial Gradient Scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/75 pointer-events-none" />
      <div className="absolute -bottom-40 -right-24 w-[640px] h-[640px] rounded-full bg-[#FF00D4]/15 blur-[160px] pointer-events-none animate-orb-drift-slow" />
      <div className="absolute -top-40 left-1/3 w-[560px] h-[560px] rounded-full bg-[#6C00FF]/18 blur-[160px] pointer-events-none animate-orb-drift" />

      {/* Top Strip */}
      <header className="relative z-10 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-white/60">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#FF2D87] animate-pulse" />
          <span className="text-white font-medium">AWS Student Builder Group · LPU</span>
        </div>
        <div className="flex items-center gap-8 font-mono">
          <span>02–04 DEC 2026</span>
          <span className="text-white tabular-nums">{clock || "09:00 AM"}</span>
        </div>
      </header>

      {/* Center Display Lockup */}
      <main className="relative z-10 max-w-5xl animate-fade-up">
        <p className="text-xs uppercase tracking-[0.26em] text-[#FF2D87] font-semibold mb-5">
          Watch &amp; Build Party 2026
        </p>

        <h1 className="text-[5.5rem] md:text-[8.5rem] font-light tracking-[-0.065em] leading-[0.84] text-white">
          AWS re<span className="text-[#FF2D87]">:</span>Invent
        </h1>

        <p className="mt-8 text-xl md:text-2xl font-light text-white/70 max-w-2xl leading-snug">
          Lovely Professional University &mdash; Reporting 9:00 AM daily.
        </p>
      </main>

      {/* Hairline 3-Pillar Footer */}
      <footer className="relative z-10 grid grid-cols-3 border-t border-white/15 pt-7 gap-8">
        {PILLARS.map((p, i) => (
          <div
            key={p.num}
            className={i > 0 ? "border-l border-white/15 pl-8" : ""}
          >
            <span className="font-mono text-xs tracking-[0.2em] text-[#FF2D87]">
              {p.num}
            </span>
            <p className="text-2xl md:text-3xl font-light tracking-[-0.03em] text-white mt-1">
              {p.label}
            </p>
            <p className="text-xs text-white/50 mt-1">{p.desc}</p>
          </div>
        ))}
      </footer>
    </div>
  );
}
