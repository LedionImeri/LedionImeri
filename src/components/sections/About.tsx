import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";

export function About() {
  const [lead, story] = profile.about;
  return (
    <section id="about" aria-labelledby="about-title" className="section border-t border-line">
      <div className="shell">
        <h2 id="about-title" className="sr-only">
          About me
        </h2>
        <p className="display-sm rise max-w-[25em] text-[clamp(1.6rem,3.5vw,3.1rem)] font-medium text-paper">{lead}</p>

        <div className="mt-14 grid gap-12 md:grid-cols-2 lg:mt-20 lg:grid-cols-12">
          <p className="lg:col-span-5 lg:col-start-1">{story}</p>
          <div className="lg:col-span-5 lg:col-start-7">
            <h3 className="display-sm text-lg">What I’m looking for</h3>
            <p className="mt-3">{profile.goals}</p>
          </div>
        </div>

        <div className="mt-20 lg:mt-28">
          <h3 className="display-sm text-2xl sm:text-3xl">How I work</h3>
          <ul className="mt-8 border-t border-line">
            {profile.principles.map((p) => (
              <li key={p.title} className="border-b border-line">
                <Link href={`/work/${p.slug}`} className="group grid gap-x-12 gap-y-3 py-8 lg:grid-cols-12 lg:items-baseline">
                  <span className="display-sm text-xl text-paper transition-colors group-hover:text-volt-soft lg:col-span-4 lg:text-2xl">{p.title}</span>
                  <span className="max-w-[38rem] text-mist lg:col-span-5">{p.body}</span>
                  <span className="inline-flex items-center gap-2 text-[0.95rem] text-fog transition-colors group-hover:text-paper lg:col-span-3 lg:justify-end">
                    {p.linkLabel}
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
