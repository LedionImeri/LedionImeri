"use client";

import { useState } from "react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups } from "@/data/skills";

/** Each technology answers one question: where did you use it? */
export function Skills() {
  const [picked, setPicked] = useState("PHP");
  const skill = skillGroups.flatMap((g) => g.skills).find((s) => s.name === picked);

  return (
    <section id="skills" aria-labelledby="skills-title" className="section border-t border-line bg-coal">
      <div className="shell">
        <SectionHeading id="skills-title" title="Tools I build with">
          <p>Pick one to see where I’ve used it.</p>
        </SectionHeading>

        <div aria-live="polite" className="sticky top-18 z-10 -mx-2 mt-12 flex min-h-20 flex-col justify-center gap-x-6 border-b border-line bg-coal/95 px-2 py-4 backdrop-blur sm:flex-row sm:items-baseline sm:justify-start lg:mt-16">
          <p className="display-sm shrink-0 text-2xl text-paper">{picked}</p>
          <p className="text-mist">{skill && skill.usedIn.length > 0 ? skill.usedIn.join(", ") : "Used in study and practice, no public project yet"}</p>
        </div>

        <dl>
          {skillGroups.map((g) => (
            <div key={g.title} className="grid gap-x-12 gap-y-4 border-b border-line py-8 lg:grid-cols-12 lg:py-10">
              <dt className="display-sm text-lg text-paper lg:col-span-4 lg:pt-2.5">{g.title}</dt>
              <dd className="lg:col-span-8">
                <ul className="-ml-3 flex flex-wrap gap-1.5">
                  {g.skills.map((s) => {
                    const on = s.name === picked;
                    return (
                      <li key={s.name}>
                        <button
                          type="button"
                          aria-pressed={on}
                          onClick={() => setPicked(s.name)}
                          onPointerEnter={(e) => e.pointerType === "mouse" && setPicked(s.name)}
                          onFocus={() => setPicked(s.name)}
                          className={`inline-flex min-h-11 items-center gap-2.5 rounded-[5px] px-3 text-[1.02rem] transition-colors duration-200 ${
                            on ? "bg-volt text-white" : "text-mist hover:text-paper"
                          }`}
                        >
                          {s.icon ? <BrandIcon name={s.icon} className="size-[1.15rem]" /> : null}
                          {s.name}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
