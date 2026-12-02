export interface PageDefinition {
  id: string;
  route: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  iconName: string;
  accentColor: string;
  gradient: string;
}

export const PAGE_REGISTRY: readonly PageDefinition[] = [
  {
    id: "reinvent-hero",
    route: "/screen/reinvent-hero",
    title: "re:Invent Hero & Pillars",
    subtitle: "Watch & Build Party 2026 · 01 HEAR · 02 BUILD · 03 CONNECT",
    category: "Event Hero",
    description: "Cinematic event-day hero with looping video, live clock, and animated 3-pillar spotlight.",
    iconName: "Sparkles",
    accentColor: "fuchsia",
    gradient: "from-fuchsia-500/20 via-purple-500/10 to-transparent",
  },
  {
    id: "perks",
    route: "/screen/perks",
    title: "Swag, Credits & Vouchers",
    subtitle: "$25 AWS Credits · $549 Skill Builder · Certification Voucher",
    category: "Perks",
    description: "Showcases official AWS Swag Kit, $25 credits, $549 Skill Builder 1-year pass, and streak vouchers.",
    iconName: "Award",
    accentColor: "pink",
    gradient: "from-pink-500/20 via-fuchsia-500/10 to-transparent",
  },
  {
    id: "workshops",
    route: "/screen/workshops",
    title: "Parallel Workshop Rooms",
    subtitle: "34-111 · 34-213 · 34-413 · 25-502 · 25-302",
    category: "Wayfinding",
    description: "Live workshop room directory for Step Functions, Kiro Core, Data Engineering, Strands SDK, and DevOps.",
    iconName: "Layers",
    accentColor: "violet",
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
  },
  {
    id: "buildathon",
    route: "/screen/buildathon",
    title: "MLH Hack Days & Buildathon",
    subtitle: "Solo Hackathon · Gemini API Key · Top 30 Selection",
    category: "Buildathon",
    description: "Day 2 Project Buildathon timeline, Build Challenge, Quiz, and Top 30 Finalist spotlight.",
    iconName: "Megaphone",
    accentColor: "fuchsia",
    gradient: "from-fuchsia-500/20 via-indigo-500/10 to-transparent",
  },
  {
    id: "schedule",
    route: "/screen/schedule",
    title: "3-Day Event Agenda",
    subtitle: "02–04 Dec 2026 · Duty Leaves & CA Clash Policy",
    category: "Schedule",
    description: "Full 3-day timetable with speaker sessions, workshop windows, and student attendance policy.",
    iconName: "CalendarDays",
    accentColor: "purple",
    gradient: "from-purple-500/20 via-fuchsia-500/10 to-transparent",
  },
  {
    id: "highlights",
    route: "/screen/highlights",
    title: "Highlights & Speaker Series",
    subtitle: "Official AWS re:Invent Highlights · 6 Speaker Sessions",
    category: "Keynotes",
    description: "Day 3 Speaker Series spotlight, Amandeep Sir's AWS re:Invent highlights, Panel Q&A, and Goodies.",
    iconName: "Users",
    accentColor: "pink",
    gradient: "from-pink-500/20 via-purple-500/10 to-transparent",
  },
  {
    id: "speakers",
    route: "/screen/speakers",
    title: "Speaker Profiles",
    subtitle: "Meet Our Speakers",
    category: "Speakers",
    description: "Sequential display of speaker profiles with photos, titles, and bios.",
    iconName: "Users",
    accentColor: "emerald",
    gradient: "from-emerald-500/20 via-green-500/10 to-transparent",
  },
  {
    id: "sample",
    route: "/screen/sample",
    title: "Screen Layout Blueprint",
    subtitle: "16:9 Layout Architecture & Essential Elements",
    category: "Blueprint",
    description: "Reference blueprint demonstrating TV safe margins, typography hierarchy, and ticker clearance.",
    iconName: "Layout",
    accentColor: "blue",
    gradient: "from-blue-500/20 via-indigo-500/10 to-transparent",
  },
] as const;

export const DEFAULT_ROUTE = "/screen/reinvent-hero";

export function isValidRoute(route: string): boolean {
  return PAGE_REGISTRY.some((page) => page.route === route);
}

export function getPageByRoute(route: string): PageDefinition | undefined {
  return PAGE_REGISTRY.find((page) => page.route === route);
}

export function getNextRoute(currentRoute: string): string {
  const currentIndex = PAGE_REGISTRY.findIndex((page) => page.route === currentRoute);
  if (currentIndex === -1 || currentIndex === PAGE_REGISTRY.length - 1) {
    return PAGE_REGISTRY[0].route;
  }
  return PAGE_REGISTRY[currentIndex + 1].route;
}

export function getPrevRoute(currentRoute: string): string {
  const currentIndex = PAGE_REGISTRY.findIndex((page) => page.route === currentRoute);
  if (currentIndex <= 0) {
    return PAGE_REGISTRY[PAGE_REGISTRY.length - 1].route;
  }
  return PAGE_REGISTRY[currentIndex - 1].route;
}
