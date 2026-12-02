"use client";

import React, { useEffect, useState } from "react";

const WORKSHOPS = [
  {
    room: "34-111",
    day1Topic: "AWS Step Functions",
    day1Speaker: "Abhishek",
    day2Topic: "AWS Step Functions",
    day2Speaker: "Abhishek",
  },
  {
    room: "34-213",
    day1Topic: "Kiro Core",
    day1Speaker: "Shrishti",
    day2Topic: "Kiro Core",
    day2Speaker: "Shrishti",
  },
  {
    room: "34-413",
    day1Topic: "Data Engineering & Analytics",
    day1Speaker: "Karan Vichare",
    day2Topic: "Data Engineering & Analytics",
    day2Speaker: "Karan Vichare",
  },
  {
    room: "25-502",
    day1Topic: "Building AI Agents with Strands SDK",
    day1Speaker: "Anurag Pandey & Anubhav",
    day2Topic: "Kiro Express",
    day2Speaker: "Amandeep Singh",
  },
  {
    room: "25-302",
    day1Topic: "Cloud-Native Engineering & DevOps",
    day1Speaker: "Srivathsan",
    day2Topic: "Cloud-Native Engineering & DevOps",
    day2Speaker: "Srivathsan",
  },
];

export default function WorkshopsScreen() {
  const [day, setDay] = useState<1 | 2>(1);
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
    const t1 = setInterval(tick, 1000);
    const t2 = setInterval(() => setDay((d) => (d === 1 ? 2 : 1)), 9000);
    return () => {
      clearInterval(t1);
      clearInterval(t2);
    };
  }, []);

  return (
    <div className="relative w-full h-full bg-[#050505] text-white overflow-hidden flex flex-col justify-between px-14 py-12 select-none">
      {/* Subtle Radial Accent */}
      <div className="absolute -bottom-36 right-1/4 w-[620px] h-[620px] rounded-full bg-[#6C00FF]/16 blur-[170px] pointer-events-none animate-orb-drift-slow" />

      {/* Header */}
      <header className="relative z-10 flex items-end justify-between border-b border-white/15 pb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#FF2D87] font-semibold mb-2">
            Parallel Technical Workshops
          </p>
          <h1 className="text-4xl md:text-5xl font-light tracking-[-0.04em] text-white">
            Room Directory
          </h1>
        </div>

        <div className="flex items-center gap-8 font-mono text-xs">
          <div className="flex items-center gap-4">
            <span className={day === 1 ? "text-white font-semibold" : "text-white/35"}>
              02 DEC · 2:00–5:00 PM
            </span>
            <span className="text-white/20">/</span>
            <span className={day === 2 ? "text-white font-semibold" : "text-white/35"}>
              03 DEC · 10:00 AM–1:00 PM
            </span>
          </div>
          <span className="text-base text-white tabular-nums">{clock || "02:00 PM"}</span>
        </div>
      </header>

      {/* Clean Editorial Table */}
      <main className="relative z-10 flex-1 flex flex-col justify-center">
        <div className="divide-y divide-white/15 border-b border-white/15">
          {WORKSHOPS.map((w) => {
            const topic = day === 1 ? w.day1Topic : w.day2Topic;
            const speaker = day === 1 ? w.day1Speaker : w.day2Speaker;
            return (
              <div
                key={w.room}
                className="py-5 grid grid-cols-12 items-center gap-6"
              >
                <div className="col-span-3 font-mono text-3xl md:text-4xl font-light tracking-tight text-white">
                  {w.room}
                </div>
                <div className="col-span-6 text-xl md:text-2xl font-light text-white tracking-tight">
                  {topic}
                </div>
                <div className="col-span-3 text-right text-sm md:text-base text-white/60 font-normal">
                  {speaker}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 flex items-center justify-between text-xs font-mono text-white/45 pt-4">
        <span>AWS re<span className="text-[#FF2D87]">:</span>Invent · LPU 2026</span>
        <span>PROCEED TO ASSIGNED WORKSHOP BLOCK</span>
      </footer>
    </div>
  );
}
