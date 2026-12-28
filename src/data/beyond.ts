/** The five stages of "Beyond the code", told with one real product: VisitKosova. */
export const beyond = {
  intro: "Writing code is one step of five. This is how VisitKosova went from a sentence to a site you can open right now.",
  liveUrl: "https://www.visitkosova.online/",
  stages: [
    { id: "idea", name: "Idea", body: "It starts as a sentence and a short list of what the product must do. Anything that doesn’t serve the sentence waits." },
    { id: "design", name: "Design", body: "Structure before style. Where the eye lands, what the first click is, then the type and colour that suit the subject." },
    { id: "development", name: "Development", body: "The interface becomes components and the list becomes logic. This function is the one that orders your trip." },
    { id: "deployment", name: "Deployment", body: "The repository is connected to Vercel, which builds the site and serves it on its own domain." },
    { id: "product", name: "Real product", body: "Now it belongs to the people who use it. It has an address, two languages and a planner that works on a phone." },
  ],
  brief: {
    sentence: "One place to discover Kosovo and plan the trip.",
    needs: ["Works in English and Albanian", "Shows every place on a map", "Builds a day-by-day plan", "Needs no account and no API key"],
  },
  palette: [
    { name: "Ink", value: "#101e24" },
    { name: "Forest", value: "#1c725a" },
    { name: "Gold", value: "#d6a85f" },
    { name: "Cream", value: "#f5f2e9" },
  ],
  pipeline: [
    { name: "GitHub", detail: "push to main" },
    { name: "Vercel", detail: "next build" },
    { name: "Live", detail: "visitkosova.online" },
  ],
} as const;
