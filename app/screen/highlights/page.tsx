"use client";

import React from "react";

const SPEAKERS = [
  { name: "Anurag Pandey", track: "AI Agents & Speaker Series" },
  { name: "Shailja Mishra", track: "Day 3 Speaker Series" },
  { name: "Hina Arora", track: "Day 3 Speaker Series" },
  { name: "Hemant Pandey", track: "Day 3 Speaker Series" },
  { name: "Harshit Jain", track: "Day 3 Speaker Series" },
  { name: "Akshita Kejriwal", track: "Day 3 Speaker Series" },
];

export default function HighlightsScreen() {
  return (
    <div className="relative w-full h-full bg-[#050505] text-white overflow-hidden flex flex-col justify-between px-14 py-12 select-none">
      {/* Subtle Ambient Accent */}
      <div className="absolute -bottom-32 -left-24 w-[600px] h-[600px] rounded-full bg-[#FF00D4]/14 blur-[170px] pointer-events-none animate-orb-drift" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-white/55 border-b border-white/15 pb-5">
        <span>AWS re<span className="text-[#FF2D87]">:</span>Invent · Day 3 Keynote &amp; Closing</span>
        <span className="font-mono">04 DECEMBER 2026</span>
      </header>

      {/* Main Editorial Split */}
      <main className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center my-auto">
        {/* Left: Main Stage Highlight */}
        <div className="lg:col-span-6">
          <p className="text-xs uppercase tracking-[0.24em] text-[#FF2D87] font-semibold mb-4">
            2:00 PM – 3:00 PM · Main Stage
          </p>
          <h1 className="text-5xl md:text-6xl font-light tracking-[-0.05em] leading-[0.95] text-white">
            Official re<span className="text-[#FF2D87]">:</span>Invent Highlights
          </h1>
          <p className="mt-5 text-xl font-light text-white/70">
            Key announcements and architectural takeaways led by{" "}
            <span className="text-white font-normal">Amandeep Sir</span>.
          </p>

          <div className="mt-10 pt-6 border-t border-white/15 grid grid-cols-2 gap-6 text-sm">
            <div>
              <span className="font-mono text-xs text-white/45 block mb-1">
                03:00 – 04:00 PM
              </span>
              <span className="text-white/85">Panel Discussion &amp; Student Q&amp;A</span>
            </div>
            <div>
              <span className="font-mono text-xs text-white/45 block mb-1">
                04:00 – 05:00 PM
              </span>
              <span className="text-white/85">Wrap-Up &amp; Goodies Distribution</span>
            </div>
          </div>
        </div>

        {/* Right: Clean 6-Speaker Roster */}
        <div className="lg:col-span-6">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-white/45 mb-4">
            Morning Speaker Series · 9:30 AM – 1:00 PM
          </p>
          <div className="divide-y divide-white/15 border-t border-b border-white/15">
            {SPEAKERS.map((spk, idx) => (
              <div
                key={spk.name}
                className="py-4 flex items-center justify-between"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[#FF2D87]">
                    0{idx + 1}
                  </span>
                  <span className="text-xl font-light text-white tracking-tight">
                    {spk.name}
                  </span>
                </div>
                <span className="text-xs text-white/50">{spk.track}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 flex items-center justify-between text-xs font-mono text-white/45 pt-4 border-t border-white/15">
        <span>LOVELY PROFESSIONAL UNIVERSITY · PUNJAB</span>
        <span>AWS STUDENT BUILDER GROUP · LPU</span>
      </footer>
    </div>
  );
}
