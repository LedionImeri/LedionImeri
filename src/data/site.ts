export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.ledionimeri.com").replace(/\/$/, ""),
  title: "Ledion Imeri | Software Developer & Full-Stack Developer",
  description:
    "Ledion Imeri is a software developer from Kosovo who builds full-stack web products with PHP, MySQL, Next.js and TypeScript. See the projects, the code beneath them and how to get in touch.",
  footerLine: "Built from the database up.",
};

export const navigation = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "beyond-the-code", label: "Beyond the code" },
  { id: "videos", label: "Videos" },
  { id: "github", label: "GitHub" },
  { id: "education", label: "Education" },
] as const;
