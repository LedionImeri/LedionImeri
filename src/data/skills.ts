import type { SkillGroup } from "@/types";

/**
 * Only technologies that appear in a real project, or that I have used in study and practice.
 * `usedIn` holds project names shown when a skill is selected.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend development",
    skills: [
      { name: "HTML", icon: "html", usedIn: ["LemboEvents", "LemboFix", "LemboFlow", "PunaKosova", "Orbit Quiz"] },
      { name: "CSS", icon: "css", usedIn: ["LemboEvents", "LemboFix", "LemboFlow", "PunaKosova", "Orbit Quiz"] },
      { name: "JavaScript", icon: "js", usedIn: ["LemboEvents", "LemboFix", "LemboFlow", "PunaKosova", "StockWise AI", "Planora AI"] },
      { name: "TypeScript", icon: "ts", usedIn: ["KerkoPun", "Pastrimi i Kauçave", "LemboTech", "VisitKosova", "LemboHookline", "This portfolio"] },
      { name: "React", icon: "react", usedIn: ["KerkoPun", "Volana Ink Spot", "Pastrimi i Kauçave", "LemboTech", "VisitKosova", "WeAreLembo", "LemboHookline", "This portfolio"] },
      { name: "Next.js", icon: "next", usedIn: ["KerkoPun", "Pastrimi i Kauçave", "LemboTech", "VisitKosova", "This portfolio"] },
      { name: "Tailwind CSS", icon: "tailwind", usedIn: ["KerkoPun", "Volana Ink Spot", "Pastrimi i Kauçave", "LemboTech", "VisitKosova", "WeAreLembo", "This portfolio"] },
      { name: "Framer Motion", icon: "motion", usedIn: ["VisitKosova", "This portfolio"] },
      { name: "Leaflet", icon: "leaflet", usedIn: ["VisitKosova"] },
      { name: "Bootstrap", icon: "bootstrap", usedIn: [] },
    ],
  },
  {
    title: "Backend development",
    skills: [
      { name: "PHP", icon: "php", usedIn: ["LemboEvents", "LemboFix", "LemboFlow", "PunaKosova", "LemboShop", "StockWise AI", "Planora AI"] },
      { name: "Go", icon: "go", usedIn: ["LemboHookline"] },
      { name: "Java", icon: "java", usedIn: [] },
      { name: "Python", icon: "python", usedIn: [] },
      { name: "JSON APIs", usedIn: ["LemboEvents", "LemboFix", "LemboFlow", "LemboHookline"] },
      { name: "LLM APIs (Groq, xAI)", usedIn: ["KerkoPun", "LemboEvents", "LemboFix", "LemboFlow", "PunaKosova", "LemboShop", "StockWise AI", "Planora AI"] },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MySQL", icon: "mysql", usedIn: ["LemboEvents", "LemboFix", "LemboFlow", "PunaKosova", "LemboShop", "StockWise AI", "Planora AI"] },
      { name: "MariaDB", icon: "mariadb", usedIn: ["LemboEvents", "LemboFix", "LemboFlow", "PunaKosova", "StockWise AI"] },
      { name: "PostgreSQL", icon: "postgres", usedIn: ["KerkoPun", "LemboTech", "LemboHookline"] },
      { name: "PDO", usedIn: ["LemboEvents", "LemboFix", "LemboFlow", "PunaKosova", "StockWise AI", "Planora AI"] },
    ],
  },
  {
    title: "Tools and technologies",
    skills: [
      { name: "Git", icon: "git", usedIn: ["Every project here"] },
      { name: "GitHub", icon: "github", usedIn: ["Every project here"] },
      { name: "Unity", icon: "unity", usedIn: ["DISSONANCE"] },
      { name: "C#", icon: "csharp", usedIn: ["DISSONANCE"] },
      { name: "Vite", icon: "vite", usedIn: ["Volana Ink Spot", "Portfolio, first version"] },
      { name: "Composer", usedIn: ["LemboFlow"] },
      { name: "XAMPP", icon: "xampp", usedIn: ["LemboEvents", "LemboFix", "LemboFlow", "PunaKosova", "StockWise AI", "Planora AI"] },
    ],
  },
  {
    title: "Deployment and infrastructure",
    skills: [
      { name: "Vercel", icon: "vercel", usedIn: ["KerkoPun", "Volana Ink Spot", "Pastrimi i Kauçave", "LemboTech", "VisitKosova", "WeAreLembo", "This portfolio"] },
      { name: "GitHub Actions", icon: "ghactions", usedIn: ["Orbit Quiz"] },
      { name: "GitHub Pages", icon: "ghpages", usedIn: ["Orbit Quiz"] },
      { name: "Apache", icon: "apache", usedIn: ["LemboEvents", "LemboFix", "LemboFlow", "PunaKosova"] },
    ],
  },
];
