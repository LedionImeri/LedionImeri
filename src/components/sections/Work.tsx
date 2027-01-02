import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectLinks } from "@/components/work/ProjectLinks";
import { ProjectNotice } from "@/components/work/ProjectNotice";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import { featuredProjects, indexedProjects, moreProjects } from "@/data/projects";
import type { Project } from "@/types";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="section border-t border-line bg-coal">
      <div className="shell">
        <SectionHeading id="work-title" title="Selected work">
          <p>Live products, real brands and the systems behind them. Look underneath a project to see the code and data that make it work.</p>
        </SectionHeading>

        <div className="mt-16 space-y-24 lg:mt-24 lg:space-y-40">
          {featuredProjects.map((p) => (p.layout === "wide" ? <WideStage key={p.slug} project={p} /> : <SplitStage key={p.slug} project={p} />))}
        </div>

        <ProjectIndex />
      </div>
    </section>
  );
}

function Title({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <>
      <p className="text-fog">
        {project.kind}, {project.year}. {project.context}.
      </p>
      <h3 className={`display mt-3 ${compact ? "text-[clamp(1.9rem,2.75vw,2.6rem)]" : "text-[clamp(1.9rem,3.6vw,3.25rem)]"}`}>
        <Link href={`/work/${project.slug}`} className="transition-colors hover:text-volt-soft">
          {project.name}
        </Link>
      </h3>
    </>
  );
}

function Features({ project }: { project: Project }) {
  return (
    <ul className="space-y-2.5 text-[0.98rem]">
      {project.features.slice(0, 4).map((f) => (
        <li key={f} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.72em] h-px w-3 shrink-0 bg-volt-soft" />
          {f}
        </li>
      ))}
    </ul>
  );
}

function Actions({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <ProjectLinks links={project.links} name={project.name} buttons />
      <Link href={`/work/${project.slug}`} className="group textlink font-semibold">
        Case study
        <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        <span className="sr-only">for {project.name}</span>
      </Link>
    </div>
  );
}

function WideStage({ project }: { project: Project }) {
  return (
    <article>
      <div className="group/visual unveil relative aspect-[16/10] overflow-hidden rounded-md bg-slate max-sm:has-data-[open=true]:aspect-[4/5] lg:aspect-[2/1]">
        <ProjectVisual project={project} sizes="(min-width: 1408px) 1296px, 94vw" linked />
      </div>
      <div className="mt-8 grid gap-x-12 gap-y-7 lg:mt-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Title project={project} />
          <p className="mt-4 text-lg text-paper">{project.tagline}</p>
        </div>
        <div className="lg:col-span-7 lg:grid lg:grid-cols-2 lg:gap-x-12">
          <div>
            <p>{project.summary}</p>
            {project.notice ? <ProjectNotice className="mt-5">{project.notice}</ProjectNotice> : null}
          </div>
          <div className="mt-6 lg:mt-0">
            <Features project={project} />
          </div>
          <div className="mt-7 lg:col-span-2 lg:mt-9">
            <p className="text-[0.95rem] text-fog">{project.stack.join(", ")}</p>
            <div className="mt-5">
              <Actions project={project} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function SplitStage({ project }: { project: Project }) {
  const flip = project.layout === "right";
  return (
    <article className="grid gap-x-12 gap-y-8 lg:grid-cols-12 lg:items-center">
      <div className={`group/visual unveil relative aspect-[16/10] overflow-hidden rounded-md bg-slate max-sm:has-data-[open=true]:aspect-[4/5] lg:col-span-8 ${flip ? "lg:order-2" : ""}`}>
        <ProjectVisual project={project} sizes="(min-width: 1408px) 850px, (min-width: 1024px) 64vw, 94vw" linked />
      </div>
      <div className="lg:col-span-4">
        <Title project={project} compact />
        <p className="mt-4 text-lg text-paper">{project.tagline}</p>
        <p className="mt-4">{project.summary}</p>
        {project.notice ? <ProjectNotice className="mt-5">{project.notice}</ProjectNotice> : null}
        <div className="mt-6">
          <Features project={project} />
        </div>
        <p className="mt-6 text-[0.95rem] text-fog">{project.stack.join(", ")}</p>
        <div className="mt-5">
          <Actions project={project} />
        </div>
      </div>
    </article>
  );
}

function ProjectIndex() {
  const rows = [
    ...indexedProjects.map((p) => ({ name: p.name, description: p.summary, stack: p.stack.filter((s) => !["HTML", "CSS"].includes(s)), links: p.links, slug: p.slug as string | null })),
    ...moreProjects.map((p) => ({ ...p, slug: null })),
  ];
  return (
    <div className="mt-28 lg:mt-44">
      <h3 className="display-sm text-2xl sm:text-3xl">More projects</h3>
      <ul className="mt-8 border-t border-line">
        {rows.map((r) => (
          <li key={r.name} className="grid gap-x-12 gap-y-2 border-b border-line py-6 lg:grid-cols-12 lg:items-baseline">
            <h4 className="display-sm text-xl lg:col-span-3">
              {r.slug ? (
                <Link href={`/work/${r.slug}`} className="transition-colors hover:text-volt-soft">
                  {r.name}
                </Link>
              ) : (
                r.name
              )}
            </h4>
            <p className="lg:col-span-5">
              {r.description} <span className="text-fog">{r.stack.join(", ")}.</span>
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-1 lg:col-span-4 lg:justify-end">
              {r.slug ? (
                <Link href={`/work/${r.slug}`} className="textlink">
                  Case study
                  <span className="sr-only"> for {r.name}</span>
                </Link>
              ) : null}
              <ProjectLinks links={r.links} name={r.name} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
