import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { VideoEmbed } from "@/components/work/VideoEmbed";
import { ProjectLinks } from "@/components/work/ProjectLinks";
import { ProjectNotice } from "@/components/work/ProjectNotice";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import { Code } from "@/components/ui/Code";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { profile } from "@/data/profile";
import { getProject, projects } from "@/data/projects";
import { videos } from "@/data/videos";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const url = `/work/${project.slug}`;
  // Portrait covers and projects without a screenshot share the site's own social image.
  const images =
    project.cover && project.cover.width > project.cover.height
      ? [{ url: project.cover.src, width: project.cover.width, height: project.cover.height, alt: project.cover.alt }]
      : [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: `${profile.name}, ${profile.title}` }];
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: `${project.name} by Ledion Imeri`, description: project.summary, images },
    twitter: { card: "summary_large_image", title: `${project.name} by Ledion Imeri`, description: project.summary, images },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length]!;
  const video = videos.find((v) => v.projectSlug === slug);
  const { study, underside } = project;
  const large = study.gallery.filter((g) => g.width >= 1000);
  const small = study.gallery.filter((g) => g.width < 1000);

  return (
    <article className="pt-18">
      <header className="shell pb-14 pt-10 lg:pb-20 lg:pt-16">
        <Link href="/#work" className="group inline-flex items-center gap-2 py-2 text-fog transition-colors hover:text-paper">
          <ArrowLeft aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
          All work
        </Link>
        <h1 className="display -ml-[0.05em] mt-6 text-[clamp(2.4rem,9vw,8.5rem)] leading-[0.92] break-words">{project.name}</h1>
        <div className="mt-8 grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <p className="display-sm max-w-[24em] text-[clamp(1.25rem,2.1vw,1.8rem)] font-medium text-paper lg:col-span-7">{project.tagline}</p>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-fog">
              {project.kind}, {project.year}
              <br />
              {project.context}
            </p>
            <ProjectLinks links={project.links} name={project.name} buttons className="mt-5" />
            {project.notice ? <ProjectNotice className="mt-5">{project.notice}</ProjectNotice> : null}
          </div>
        </div>
      </header>

      <div className="shell">
        <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-slate max-sm:has-data-[open=true]:aspect-[4/5] lg:aspect-[16/9]">
          <ProjectVisual project={project} sizes="(min-width: 1408px) 1296px, 94vw" eager />
        </div>
      </div>

      <div className="shell grid gap-x-12 gap-y-14 py-20 lg:grid-cols-12 lg:py-32">
        <div className="lg:col-span-6">
          <h2 className="display-sm text-2xl sm:text-3xl">The problem</h2>
          <p className="mt-5 text-lg">{study.problem}</p>
          <p className="mt-5">{project.summary}</p>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <h2 className="display-sm text-2xl sm:text-3xl">What it does</h2>
          <ul className="mt-5 border-t border-line">
            {project.features.map((f) => (
              <li key={f} className="border-b border-line py-3">
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-fog">Built with {project.stack.join(", ")}.</p>
        </div>
      </div>

      <section aria-labelledby="decisions" className="border-y border-line bg-coal py-20 lg:py-32">
        <div className="shell">
          <h2 id="decisions" className="display text-[clamp(2rem,4.4vw,4rem)]">
            Decisions that mattered
          </h2>
          <ul className="mt-12 lg:mt-16">
            {study.decisions.map((d) => (
              <li key={d.title} className="grid gap-x-12 gap-y-4 border-t border-line py-10 lg:grid-cols-12 lg:py-14">
                <h3 className="display-sm text-xl lg:col-span-4 lg:text-2xl">{d.title}</h3>
                <div className="min-w-0 lg:col-span-8">
                  <p className="max-w-2xl text-lg">{d.body}</p>
                  {d.code ? (
                    <figure className="mt-7">
                      <Code source={d.code.source} language={d.code.language} className="ruled overflow-x-auto rounded-md border border-[#33405f] p-5 text-[0.8rem] leading-relaxed sm:p-6 sm:text-[0.88rem]" />
                      <figcaption className="mt-3 text-[0.95rem]">
                        <ExternalLink href={d.code.href}>{d.code.file}</ExternalLink>
                      </figcaption>
                    </figure>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
          {underside ? (
            <p className="border-t border-line pt-8">
              The excerpt under the image above comes from <ExternalLink href={underside.code.href}>{underside.code.file}</ExternalLink>
            </p>
          ) : null}
        </div>
      </section>

      {study.team ? (
        <section aria-labelledby="team" className="shell py-20 lg:py-32">
          <h2 id="team" className="display-sm text-2xl sm:text-3xl">
            The team
          </h2>
          <dl className="mt-8 max-w-3xl border-t border-line">
            {study.team.map((t) => (
              <div key={t.name} className="grid gap-x-12 border-b border-line py-4 sm:grid-cols-2">
                <dt className="font-semibold text-paper">{t.name}</dt>
                <dd>{t.role}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {study.gallery.length > 0 || video ? (
        <section aria-labelledby="screens" className="shell py-20 lg:py-32">
          <h2 id="screens" className="display-sm text-2xl sm:text-3xl">
            On screen
          </h2>
          {video ? (
            <div className="mt-8">
              <VideoEmbed video={video} />
            </div>
          ) : null}
          <div className="mt-8 grid gap-x-8 gap-y-12 lg:mt-12 lg:grid-cols-2">
            {large.map((g) => (
              <figure key={g.src} className={large.length % 2 === 1 && g === large[0] ? "lg:col-span-2" : ""}>
                <Image src={g.src} alt={g.alt} width={g.width} height={g.height} sizes={large.length % 2 === 1 && g === large[0] ? "(min-width: 1408px) 1296px, 94vw" : "(min-width: 1408px) 632px, (min-width: 1024px) 46vw, 94vw"} className="w-full rounded-md" />
                <figcaption className="mt-3 text-[0.95rem] text-fog">{g.caption}</figcaption>
              </figure>
            ))}
          </div>
          {small.length > 0 ? (
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {small.map((g) => (
                <figure key={g.src}>
                  <Image src={g.src} alt={g.alt} width={g.width} height={g.height} sizes="(min-width: 1024px) 400px, 470px" quality={85} className="w-full rounded-md" />
                  <figcaption className="mt-3 text-[0.95rem] text-fog">{g.caption}</figcaption>
                </figure>
              ))}
            </div>
          ) : null}
        </section>
      ) : null}

      <Link href={`/work/${next.slug}`} className="group block border-t border-line transition-colors duration-500 hover:bg-volt">
        <div className="shell flex items-end justify-between gap-5 py-16 lg:py-24">
          <div>
            <p className="text-fog transition-colors group-hover:text-white">Next project</p>
            <p className="display mt-3 text-[clamp(1.65rem,6.6vw,6rem)] text-paper">{next.name}</p>
          </div>
          <ArrowRight aria-hidden="true" className="mb-2 size-[clamp(1.6rem,5vw,4.5rem)] shrink-0 text-paper transition-transform duration-500 ease-glide group-hover:translate-x-3" strokeWidth={1.25} />
        </div>
      </Link>
    </article>
  );
}
