import type { Certificate } from "@/types";

/**
 * ── Adding a certificate ────────────────────────────────────────────────
 * 1. Put the image (JPG, PNG or WebP) in public/certifikatat/
 * 2. Add an entry below with the exact file name and its pixel size
 *
 * The browser can't list a folder, so this file is the only place that knows
 * which certificates exist. Order doesn't matter, the list is sorted by sortDate.
 */
export const certificates: Certificate[] = [
  {
    id: "ui-ux-workshop",
    title: "From Idea to Interface: The Psychology and Principles Behind UI/UX Design",
    issuer: "AAB College",
    date: "19 December 2026",
    sortDate: "2026-12-19",
    kind: "Workshop",
    description: "Completed a workshop on how people read interfaces and the design principles that follow from it. Trainer: Arti Haskaj.",
    image: "ui-ux-workshop.jpg",
    width: 2000,
    height: 1414,
  },
  {
    id: "frost-game-jam",
    title: "Frost Game Jam 2026",
    issuer: "Kosovo Game Industry Association (KGIA)",
    date: "11–13 December 2026",
    sortDate: "2026-12-13",
    kind: "Game jam",
    description: "Took part in the jam at TechPark Prishtina, where my team built DISSONANCE in 48 hours.",
    image: "frost-game-jam.jpg",
    width: 1258,
    height: 860,
  },
  {
    id: "game-craft-bootcamp",
    title: "Game Craft Bootcamp",
    issuer: "KGIA, in partnership with STIKK",
    date: "November–December 2026",
    sortDate: "2026-12-12",
    kind: "Bootcamp",
    description: "Completed the 2026 edition of the game development bootcamp in Prishtina, supported by the Ministry of Sport and Youth.",
    image: "game-craft-bootcamp.jpg",
    width: 2000,
    height: 1414,
  },
  {
    id: "idea-to-ai-prototype",
    title: "From Idea to Your Prototype with Artificial Intelligence",
    issuer: "AAB College, Faculty of Computer Science",
    date: "December 2026",
    sortDate: "2026-12-01",
    kind: "Workshop",
    description: "Completed a workshop on turning an idea into a working prototype with AI. Original title: “Nga Ideja në prototipin tënd me Inteligjencë Artificiale”.",
    image: "idea-to-ai-prototype.jpg",
    width: 1793,
    height: 1200,
  },
  {
    id: "build-with-ai-workshop",
    title: "Build with AI: From Prompts to AI Agents and Real Solutions",
    issuer: "AI Everywhere, at AAB College",
    date: "4 November 2026",
    sortDate: "2026-11-04",
    kind: "Workshop",
    description: "Took part in a workshop on moving from prompts to AI agents. Original title: “Build with AI: Nga Prompt-et te AI Agents dhe zgjidhjet reale”.",
    image: "build-with-ai-workshop.jpg",
    width: 1236,
    height: 872,
  },
  {
    id: "github-copilot-dev-days",
    title: "GitHub Copilot Dev Days Workshop",
    issuer: "Albanian Azure User Group, hosted by AAB College",
    date: "27 October 2026",
    sortDate: "2026-10-27",
    kind: "Workshop",
    description: "Attended a hands-on workshop on GitHub Copilot and AI-assisted development.",
    image: "github-copilot-dev-days.jpg",
    width: 1236,
    height: 866,
  },
  {
    id: "ccna-bootcamp",
    title: "Two-Day CCNA Bootcamp",
    issuer: "AAB College, Faculty of Computer Science",
    date: "8–9 January 2026",
    sortDate: "2026-01-09",
    kind: "Bootcamp",
    description: "Took part in a two-day networking bootcamp covering CCNA. Trainer: Shpejtim Nuredini.",
    image: "ccna-bootcamp.jpg",
    width: 2000,
    height: 1400,
  },
  {
    id: "home-automation-training",
    title: "Home Automation, Panel Builder and Cabling Systems",
    issuer: "Business Support Centre Kosovo, funded by the EU",
    date: "March 2022",
    sortDate: "2022-03",
    kind: "Training",
    description: "Completed three practical modules: home automation, panel building and cabling systems.",
    image: "home-automation-training.jpg",
    width: 2000,
    height: 1400,
  },
];

/** Builds the public URL for a certificate image. */
export const certificateSrc = (c: Pick<Certificate, "image">) => `/certifikatat/${encodeURIComponent(c.image)}`;
