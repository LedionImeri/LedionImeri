import { About } from "@/components/sections/About";
import { Beyond } from "@/components/sections/Beyond";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { GitHub } from "@/components/sections/GitHub";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { Skills } from "@/components/sections/Skills";
import { Terminal } from "@/components/sections/Terminal";
import { Videos } from "@/components/sections/Videos";
import { Work } from "@/components/sections/Work";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { socials } from "@/data/socials";

/** GitHub numbers refresh at most once an hour. Everything else is static. */
export const revalidate = 3600;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: site.url,
  jobTitle: "Software Developer",
  email: `mailto:${profile.email}`,
  description: profile.intro,
  address: { "@type": "PostalAddress", addressLocality: "Prishtina", addressCountry: "XK" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "AAB College" },
  sameAs: socials.map((s) => s.url),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <Hero />
      <About />
      <Work />
      <Beyond />
      <Skills />
      <Videos />
      <GitHub />
      <Journey />
      <Education />
      <Terminal />
      <Contact />
    </>
  );
}
