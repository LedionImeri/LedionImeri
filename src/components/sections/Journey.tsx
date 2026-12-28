import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { journey } from "@/data/journey";

const X = { study: 12, build: 44 } as const;

/** Drawn as a commit graph: study is the main branch, projects branch off it and merge back in. */
export function Journey() {
  const firstBuild = journey.findIndex((m) => m.lane === "build");
  const lastBuild = journey.findLastIndex((m) => m.lane === "build");

  return (
    <section id="journey" aria-labelledby="journey-title" className="section border-t border-line">
      <div className="shell">
        <SectionHeading id="journey-title" title="Two branches, one direction">
          <p className="flex flex-wrap gap-x-6 gap-y-1">
            <span className="inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="size-3 rounded-full border-2 border-fog" /> Study
            </span>
            <span className="inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="size-3 rounded-full bg-volt" /> Projects
            </span>
          </p>
        </SectionHeading>

        <ol className="mt-14 lg:mt-20">
          {journey.map((m, i) => {
            const onBuild = m.lane === "build";
            const passing = i >= firstBuild && i <= lastBuild;
            return (
              <li key={`${m.date}-${m.title}`} className="grid grid-cols-[3.75rem_1fr] gap-x-4 lg:grid-cols-[12rem_4.5rem_1fr] lg:gap-x-8">
                <p className="hidden pt-0.5 text-right text-fog lg:block">{m.date}</p>
                <div aria-hidden="true" className="relative">
                  {i < journey.length - 1 ? <span className="draw-down absolute bottom-0 w-0.5 bg-line" style={{ left: X.study - 1, top: i === 0 ? 14 : 0 }} /> : <span className="absolute top-0 h-3.5 w-0.5 bg-line" style={{ left: X.study - 1 }} />}
                  {passing ? <span className="draw-down absolute inset-y-0 w-0.5 bg-volt" style={{ left: X.build - 1 }} /> : null}
                  {i === firstBuild - 1 ? <Curve d={`M ${X.study} 0 C ${X.study} 34, ${X.build} 22, ${X.build} 56`} className="bottom-0" /> : null}
                  {i === lastBuild + 1 ? <Curve d={`M ${X.build} 0 C ${X.build} 34, ${X.study} 22, ${X.study} 56`} className="top-0" /> : null}
                  <span
                    className={`absolute top-[0.4rem] size-4 -translate-x-1/2 rounded-full ring-[6px] ring-ink ${onBuild ? "bg-volt" : "border-[3px] border-fog bg-ink"}`}
                    style={{ left: X[m.lane] }}
                  />
                </div>
                <div className="pb-14 lg:pb-16">
                  <p className="mb-1 text-[0.95rem] text-fog lg:hidden">{m.date}</p>
                  <h3 className="display-sm text-xl lg:text-2xl">{m.title}</h3>
                  <p className="mt-2 max-w-xl">{m.body}</p>
                  {m.href ? (
                    <Link href={m.href} className="group textlink mt-2 text-[0.98rem]">
                      {m.linkLabel}
                      <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Curve({ d, className }: { d: string; className: string }) {
  return (
    <svg width="60" height="56" viewBox="0 0 60 56" fill="none" className={`absolute left-0 ${className}`}>
      <path d={d} stroke="var(--color-volt)" strokeWidth="2" />
    </svg>
  );
}
