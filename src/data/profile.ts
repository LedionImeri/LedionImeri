/** Personal information. Everything here is safe to edit without touching a component. */
export const profile = {
  name: "Ledion Imeri",
  title: "Software Developer | Full-Stack Developer",
  location: "Prishtina, Kosovo",
  email: "ledionimeri25@gmail.com",
  /** Shown in the hero. Set to "" to hide it. */
  availability: "Open to developer roles and new projects",
  intro:
    "I build web products from end to end: the interface people use, the logic that keeps it honest, and the database underneath.",
  about: [
    "I’m a software developer from Kosovo. I completed my Professional Bachelor in Programming at AAB College in October 2026 and I’m now studying for a master’s in Computer Science at the same college.",
    "I learned by building whole products instead of isolated exercises. My diploma project was a job platform for Kosovo. After it came booking, ticketing and invoicing systems written in plain PHP and MySQL, with no framework in between, so sessions, transactions and security were mine to get right. Since then I’ve moved into Next.js and TypeScript, and I led a team through a 48-hour game jam in Unity.",
  ],
  /** Principles, each backed by something that exists in a repository. */
  principles: [
    {
      title: "Know the layer below",
      body: "Two people will click “Book” in the same second. LemboEvents and LemboFix both lock the row in the database first, because the interface can’t prevent that on its own.",
      slug: "lemboevents",
      linkLabel: "How LemboEvents handles it",
    },
    {
      title: "The server decides",
      body: "LemboFlow recalculates every invoice total on save, in whole cents, and ignores whatever total the browser sent.",
      slug: "lemboflow",
      linkLabel: "How LemboFlow handles it",
    },
    {
      title: "Finish the thing",
      body: "For DISSONANCE we chose a small game that runs from New Game to both endings over a bigger one that doesn’t.",
      slug: "dissonance",
      linkLabel: "How the game was built",
    },
  ],
  goals:
    "I’m looking for a team with experienced engineers where I can contribute early, take on real responsibility and keep growing as a full-stack developer. I’m also open to building websites and web applications for clients.",
} as const;
