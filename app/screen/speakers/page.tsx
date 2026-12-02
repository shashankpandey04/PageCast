"use client";

import React, { useState, useEffect } from "react";

interface Speaker {
  name: string;
  title: string;
  bio: string;
  photoUrl: string;
}

const speakers: Speaker[] = [
  {
    name: "Abhishek Dhakad",
    title: "SDE-2, AWS",
    bio: "SDE-2 at AWS and a member of the AWS re:Invent Committee. An LPU alumnus ('23), he brings first-hand experience of building cloud services at scale.",
    photoUrl: "https://static.awslpu.in/Abhishek%20Dhakad.jpg",
  },
  {
    name: "Shrishti",
    title: "SDE-2, AWS",
    bio: "SDE-2 at Amazon and a member of the AWS re:Invent Committee, with hands-on experience building and shipping software at scale.",
    photoUrl: "https://static.awslpu.in/Shrishti.jpg",
  },
  {
    name: "Amandeep Singh Bajwa",
    title: "Full Stack Architect, TCS",
    bio: "Principal Engineer and Full Stack Architect at TCS, working with ReactJS, NextJS, GraphQL and NodeJS. He leads AWS User Group Punjab, organizes tech meetups and serves on the re:Invent Committee.",
    photoUrl: "https://static.awslpu.in/Amandeep_Sir.png",
  },
  {
    name: "Karan Vichare",
    title: "Solutions Architect, Ganit Inc.",
    bio: "Solutions Architect at Ganit, an AWS Golden Jacket holder, AWS Ambassador and Community Builder, and 15x AWS certified. He specializes in data engineering and analytics workloads.",
    photoUrl: "https://static.awslpu.in/Karan%20Vichare.jpg",
  },
  {
    name: "Srivathsan Srinivasan",
    title: "DevSecOps Engineer, Cloud & Infrastructure, Augrade",
    bio: "DevSecOps and cloud infrastructure engineer at Augrade (ex-Firecompass) and founder of Vyoogam and SubScope. He focuses on automation, cloud infrastructure and security.",
    photoUrl: "https://static.awslpu.in/Srivathsan%20Shrinivasan.jpg",
  },
  {
    name: "Harshit Jain",
    title: "Founder, TechReferrals",
    bio: "Founder of TechReferrals.in and former Staff Engineer at Intuit, helping engineers find their next opportunity. He has an audience of 44K+ on LinkedIn and 59K+ on X.",
    photoUrl: "https://static.awslpu.in/Harshit%20Jain.jpg",
  },
  {
    name: "Akshita Kejriwal",
    title: "Ex-Staff Software Engineer, Intuit India",
    bio: "Former Staff Software Engineer at Intuit India and an IGDTUW alumna, with deep experience building scalable software products.",
    photoUrl: "https://static.awslpu.in/Akshita%20Kejriwal.jpg",
  },
  {
    name: "Hemant Pandey",
    title: "Senior Software Engineer, LinkedIn",
    bio: "Senior Software Engineer at LinkedIn (ex-Meta, Salesforce, Tesla), featured in Business Insider and on Times Square. He helps developers grow their careers, with 74K+ followers on LinkedIn.",
    photoUrl: "https://static.awslpu.in/Hemant%20Pandey.jpg",
  },
  {
    name: "Hina Arora",
    title: "Founder, BrandBuilders",
    bio: "Founder of BrandBuilders and former Engineering Manager at Jio, with 10+ years in tech and AI. She helps tech leaders build their personal brand, with 328K+ LinkedIn followers.",
    photoUrl: "https://static.awslpu.in/Hina%20Arora.jpg",
  },
  {
    name: "Shailja Mishra",
    title: "Data & Applied Scientist 2, Microsoft",
    bio: "Data and Applied Scientist 2 at Microsoft and a LinkedIn Top Data Science Voice, with 180K+ LinkedIn and 115K Instagram followers.",
    photoUrl: "https://static.awslpu.in/Shailja%20Mishra.jpg",
  },
  {
    name: "Anurag Pandey",
    title: "Founding Engineer, Stamina",
    bio: "Founding Engineer at Stamina (ex-founder of Relio) and a 3x founding engineer, building customer-acquisition tools for B2B SMBs. He speaks on startup engineering and cloud infrastructure.",
    photoUrl: "https://static.awslpu.in/Anurag%20Pandey.jpg",
  },
  {
    name: "Anubhav Jaiswal",
    title: "SDE, agasty.ai",
    bio: "SDE at agasty.ai, which is building a Guardian AI for schools, and former Executive Lead of AWS Student Builders Group. His focus areas are AI/ML, web and Android development, and community leadership.",
    photoUrl: "https://static.awslpu.in/Anubhav%20Jaiswal.jpg",
  },
];

export default function SpeakersScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (speakers.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % speakers.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  if (speakers.length === 0) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-[#050505] text-white text-2xl font-light">
        No speaker data available.
      </div>
    );
  }

  const speaker = speakers[currentIndex];
  const nextSpeaker = speakers[(currentIndex + 1) % speakers.length];

  return (
    <div className="relative w-full h-full bg-[#050505] text-white overflow-hidden flex flex-col justify-between px-14 py-12 select-none">
      {/* Subtle Atmospheric Glows */}
      <div className="absolute -top-36 -left-24 w-[580px] h-[580px] rounded-full bg-[#FF00D4]/12 blur-[170px] pointer-events-none animate-orb-drift" />
      <div className="absolute -bottom-36 right-0 w-[580px] h-[580px] rounded-full bg-[#6C00FF]/15 blur-[170px] pointer-events-none animate-orb-drift-slow" />

      {/* Top Editorial Bar */}
      <header className="relative z-10 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-white/55 border-b border-white/15 pb-5">
        <span>
          AWS re<span className="text-[#FF2D87]">:</span>Invent · Speaker Lineup
        </span>
        <span className="font-mono text-white/80 tabular-nums">
          {String(currentIndex + 1).padStart(2, "0")} / {String(speakers.length).padStart(2, "0")}
        </span>
      </header>

      {/* Main Keynote Speaker Stage */}
      <main
        key={speaker.name}
        className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center my-auto animate-fade-up"
      >
        {/* Left: Portrait */}
        <div className="lg:col-span-5 flex justify-center lg:justify-start">
          <div className="relative w-72 h-72 md:w-[380px] md:h-[420px] rounded-xl overflow-hidden border border-white/15 bg-white/[0.02]">
            <img
              src={speaker.photoUrl}
              alt={speaker.name}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Right: Speaker Details */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-xs uppercase tracking-[0.24em] text-[#FF2D87] font-semibold mb-3">
            Featured Speaker
          </p>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-[-0.045em] leading-[0.95] text-white">
            {speaker.name}
          </h1>

          <p className="mt-4 text-xl md:text-2xl font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#FF00D4] to-[#8B5CFF]">
            {speaker.title}
          </p>

          <div className="mt-8 pt-7 border-t border-white/15">
            <p className="text-lg md:text-xl font-light text-white/75 leading-relaxed max-w-2xl">
              {speaker.bio}
            </p>
          </div>
        </div>
      </main>

      {/* Bottom Progress & Next Up */}
      <footer className="relative z-10 border-t border-white/15 pt-5 flex items-center justify-between gap-8">
        <div className="flex-1 grid grid-cols-12 gap-1.5">
          {speakers.map((s, idx) => (
            <div
              key={s.name}
              className={`h-[2px] rounded-full transition-all duration-500 ${
                idx === currentIndex
                  ? "bg-gradient-to-r from-[#FF00D4] to-[#8B5CFF]"
                  : idx < currentIndex
                  ? "bg-white/40"
                  : "bg-white/15"
              }`}
            />
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2 text-xs font-mono text-white/45 shrink-0">
          <span>NEXT:</span>
          <span className="text-white/80">{nextSpeaker.name}</span>
        </div>
      </footer>
    </div>
  );
}
