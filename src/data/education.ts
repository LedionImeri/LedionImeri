import type { Degree } from "@/types";

export const education: Degree[] = [
  {
    title: "Master’s in Computer Science",
    institution: "AAB College, Prishtina",
    period: "Current",
    status: "In progress",
    description: "Broadening from professional programming into general computer science.",
  },
  {
    title: "Professional Bachelor in Programming",
    institution: "AAB College, Prishtina",
    period: "2023 – 2026",
    status: "Completed",
    description: "Finished with PunaKosova, a full-stack job platform, as my diploma project.",
    facts: [
      { label: "Awarded", value: "16 October 2026" },
      { label: "Credits", value: "180 ECTS" },
      { label: "Level", value: "NQF/EQF 6" },
      { label: "Average grade", value: "8.69" },
    ],
    diploma: {
      id: "diploma",
      title: "Professional Bachelor in Programming",
      issuer: "AAB College",
      date: "16 October 2026",
      sortDate: "2026-10-16",
      kind: "Certificate",
      description: "University diploma. My date of birth and the diploma number are covered in this public copy.",
      image: "diploma-bachelor-programming.jpg",
      width: 2000,
      height: 1400,
    },
  },
];
