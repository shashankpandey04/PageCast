"use client";

import React from "react";

const PHASES = [
  {
    code: "10:00 AM",
    title: "Solo Hackathon · MLH Hack Days",
    desc: "Build individually using your Gemini API key and AWS cloud services.",
  },
  {
    code: "02:00 PM",
    title: "Build Challenge · Quiz & Live Q&A",
    desc: "Complete live engineering challenges and maintain your task streak.",
  },
  {
    code: "05:00 PM",
    title: "Submission Window & Top 30 Selection",
    desc: "Final project submissions close. Top 30 builders advance.",
  },
];

export default function BuildathonScreen() {
  return (
    <div className="relative w-full h-full bg-[#050505] text-white overflow-hidden flex flex-col justify-between px-14 py-12 select-none">
      {/* Subtle Atmospheric Glows */}
      <div className="absolute -top-32 left-1/4 w-[600px] h-[600px] rounded-full bg-[#FF00D4]/14 blur-[170px] pointer-events-none animate-orb-drift" />
      <div className="absolute -bottom-32 right-1/4 w-[600px] h-[600px] rounded-full bg-[#6C00FF]/16 blur-[170px] pointer-events-none animate-orb-drift-slow" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-white/55 border-b border-white/15 pb-5">
        <span>AWS re<span className="text-[#FF2D87]">:</span>Invent · Day 2 Build Track</span>
        <span className="font-mono">03 DECEMBER 2026</span>
      </header>

      {/* Main Split */}
      <main className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center my-auto">
        <div className="lg:col-span-6">
          <p className="text-xs uppercase tracking-[0.24em] text-[#FF2D87] font-semibold mb-4">
            Solo Hackathon · Gemini API Key
          </p>
          <h1 className="text-6xl md:text-7xl font-light tracking-[-0.055em] leading-[0.9] text-white">
            MLH Hack Days
            <span className="block text-white/45 mt-2">&amp; Buildathon</span>
          </h1>
          <div className="mt-10 pt-8 border-t border-white/15 flex items-baseline gap-5">
            <span className="text-5xl font-light tracking-[-0.04em] text-transparent bg-clip-text bg-gradient-to-r from-[#FF00D4] to-[#8B5CFF]">
              Top 30
            </span>
            <span className="text-sm text-white/60">
              Builders selected from Day 2 submissions
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 divide-y divide-white/15 border-t border-b border-white/15">
          {PHASES.map((phase) => (
            <div key={phase.code} className="py-6">
              <span className="font-mono text-xs tracking-[0.18em] text-[#FF2D87]">
                {phase.code}
              </span>
              <h2 className="text-2xl font-light text-white tracking-tight mt-1">
                {phase.title}
              </h2>
              <p className="text-sm text-white/55 mt-1.5">{phase.desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 flex items-center justify-between text-xs font-mono text-white/45 pt-4 border-t border-white/15">
        <span>SOLO PARTICIPATION · BRING YOUR GEMINI API KEY</span>
        <span>$25 AWS CREDITS ENABLED</span>
      </footer>
    </div>
  );
}
