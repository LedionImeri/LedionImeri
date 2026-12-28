import type { Milestone } from "@/types";

/** Newest first. `lane` decides which branch of the graph a milestone sits on. */
export const journey: Milestone[] = [
  { date: "Now", lane: "study", title: "Master’s in Computer Science", body: "Studying at AAB College while building in public on GitHub and YouTube." },
  { date: "December 2026", lane: "build", title: "VisitKosova goes live", body: "A bilingual travel guide to Kosovo, built with Next.js and TypeScript.", href: "/work/visitkosova", linkLabel: "Read the case study" },
  { date: "December 2026", lane: "build", title: "Led a team at Frost Game Jam", body: "Five people, 48 hours, one finished horror game in Unity.", href: "/work/dissonance", linkLabel: "See DISSONANCE" },
  { date: "October 2026", lane: "build", title: "The Lembo products and CodeWithLedion", body: "Published LemboFix, LemboEvents, LemboFlow and LemboShop, and started explaining projects on YouTube.", href: "#videos", linkLabel: "Watch the videos" },
  { date: "October 2026", lane: "study", title: "Graduated in Programming", body: "Professional Bachelor from AAB College, with PunaKosova as the diploma project.", href: "/work/punakosova", linkLabel: "See PunaKosova" },
  { date: "January 2026", lane: "study", title: "CCNA bootcamp", body: "Two days on networking at the Faculty of Computer Science." },
  { date: "2023", lane: "study", title: "Started programming at university", body: "Enrolled in the Programming program at AAB College for the 2023/24 academic year." },
  { date: "March 2022", lane: "study", title: "First technical certificate", body: "Home automation, panel building and cabling, in an EU-funded training." },
];
