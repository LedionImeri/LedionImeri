"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoEmbed } from "@/components/work/VideoEmbed";
import { videos } from "@/data/videos";

const CHANNEL = "https://www.youtube.com/@codewithledion";

export function Videos() {
  const [current, setCurrent] = useState(0);
  const video = videos[current];
  if (!video) return null;

  return (
    <section id="videos" aria-labelledby="videos-title" className="section border-t border-line">
      <div className="shell">
        <SectionHeading id="videos-title" title="Watch them run">
          <p>
            On YouTube I walk through each project screen by screen, as{" "}
            <a href={CHANNEL} target="_blank" rel="noopener noreferrer" className="text-paper underline decoration-line underline-offset-4 transition-colors hover:decoration-volt-soft">
              CodeWithLedion
            </a>
            .
          </p>
        </SectionHeading>

        <div className="mt-14 grid gap-x-12 gap-y-8 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <VideoEmbed key={video.id} video={video} />
            <div className="mt-6 grid gap-x-12 gap-y-4 sm:grid-cols-[1fr_auto]">
              <p className="max-w-xl">{video.description}</p>
              <div className="flex flex-wrap gap-x-6 sm:justify-end">
                {video.projectSlug ? (
                  <Link href={`/work/${video.projectSlug}`} className="textlink self-start">
                    Case study
                  </Link>
                ) : null}
                <ExternalLink href={`https://www.youtube.com/watch?v=${video.id}`} className="self-start">
                  Open on YouTube
                </ExternalLink>
              </div>
            </div>
          </div>

          <ul className="border-t border-line lg:col-span-4">
            {videos.map((v, i) => (
              <li key={v.id} className="border-b border-line">
                <button
                  type="button"
                  aria-pressed={i === current}
                  onClick={() => setCurrent(i)}
                  className="group flex w-full items-center gap-4 py-3.5 text-left"
                >
                  <span className={`relative aspect-video w-28 shrink-0 overflow-hidden rounded-[4px] outline-2 outline-offset-2 transition-[outline-color,opacity] duration-300 ${i === current ? "outline-volt" : "opacity-65 outline-transparent group-hover:opacity-100"}`}>
                    <Image src={v.thumbnail} alt="" fill sizes="112px" className="object-cover" />
                  </span>
                  <span>
                    <span className={`display-sm block text-lg transition-colors ${i === current ? "text-paper" : "text-mist group-hover:text-paper"}`}>{v.title}</span>
                    <span className="block text-[0.95rem] text-fog">
                      {v.duration}, {v.published}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
