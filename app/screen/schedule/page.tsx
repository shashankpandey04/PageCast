"use client";

import React, { useEffect, useState } from "react";

const DAYS = [
  {
    day: "01",
    date: "02 DEC",
    title: "Opening & Keynotes",
    items: [
      { time: "09:00 AM", label: "Registration & AWS SBG Intro · Ashish" },
      { time: "10:00 AM", label: "AWS Introductory Session & Felicitation" },
      { time: "10:30 AM", label: "Opening Keynotes · Abhishek, Srivathsan" },
      { time: "11:30 AM", label: "Speakers · Shrishti, Karan Vichare, Anubhav" },
      { time: "02:00 PM", label: "Parallel Technical Workshops (5 Rooms)" },
    ],
  },
  {
    day: "02",
    date: "03 DEC",
    title: "Hands-On & Buildathon",
    items: [
      { time: "09:00 AM", label: "Registration & Event Intro" },
      { time: "10:00 AM", label: "Parallel Workshops & Project Buildathon" },
      { time: "02:00 PM", label: "Build Challenge · Quiz · Q&A · Submissions" },
      { time: "05:00 PM", label: "Top 30 Builders Selected" },
    ],
  },
  {
    day: "03",
    date: "04 DEC",
    title: "Speaker Series & Closing",
    items: [
      { time: "09:30 AM", label: "6 Speaker Sessions (Morning Track)" },
      { time: "02:00 PM", label: "Official re:Invent Highlights · Amandeep Sir" },
      { time: "03:00 PM", label: "Panel Discussion & Student Q&A" },
      { time: "04:00 PM", label: "Wrap-Up & Goodies Distribution" },
    ],
  },
];

export default function ScheduleScreen() {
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
    <div className="relative w-full h-full bg-[#050505] text-white overflow-hidden flex flex-col justify-between px-14 py-12 select-none">
      {/* Subtle Ambient Glow */}
      <div className="absolute -top-40 right-1/3 w-[600px] h-[600px] rounded-full bg-[#6C00FF]/14 blur-[170px] pointer-events-none animate-orb-drift" />

      {/* Header */}
      <header className="relative z-10 flex items-end justify-between border-b border-white/15 pb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#FF2D87] font-semibold mb-2">
            02–04 December 2026 · Reporting 9:00 AM Daily
          </p>
          <h1 className="text-4xl md:text-5xl font-light tracking-[-0.04em] text-white">
            Event Schedule
          </h1>
        </div>
        <div className="font-mono text-base text-white tabular-nums">
          {clock || "09:00 AM"}
        </div>
      </header>

      {/* 3-Column Editorial Timetable */}
      <main className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-10 my-auto">
        {DAYS.map((d, idx) => (
          <div
            key={d.day}
            className={idx > 0 ? "lg:border-l lg:border-white/15 lg:pl-10" : ""}
          >
            <div className="flex items-baseline justify-between mb-2">
              <span className="font-mono text-xs tracking-[0.2em] text-[#FF2D87]">
                DAY {d.day} · {d.date}
              </span>
              {idx === 0 && (
                <span className="font-mono text-[10px] tracking-[0.2em] text-emerald-400">
                  TODAY
                </span>
              )}
            </div>
            <h2 className="text-2xl font-light text-white tracking-tight pb-4 mb-4 border-b border-white/15">
              {d.title}
            </h2>

            <div className="space-y-4">
              {d.items.map((item) => (
                <div key={item.time} className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-white/45 w-20 shrink-0 tabular-nums">
                    {item.time}
                  </span>
                  <span className="text-sm text-white/85 font-light leading-snug">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </main>

      {/* Footer: Attendance Policy */}
      <footer className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs text-white/55 border-t border-white/15 pt-5">
        <span>
          <strong className="text-white font-medium">Duty Leaves:</strong> 9:00 AM – 5:00 PM across all 3 days.
        </span>
        <span>
          <strong className="text-white font-medium">CA Clash Policy:</strong> Attend scheduled CAs, then return to venue for attendance marking.
        </span>
      </footer>
    </div>
  );
}
