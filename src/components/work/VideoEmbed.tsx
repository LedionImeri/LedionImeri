"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import type { Video } from "@/types";

/** The player loads from YouTube only after someone presses play. */
export function VideoEmbed({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-md bg-slate">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
          title={`${video.title} on YouTube`}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play, ${video.duration}: ${video.title} walkthrough`} className="group absolute inset-0">
          <Image src={video.thumbnail} alt="" fill sizes="(min-width: 1408px) 1296px, 94vw" quality={85} className="object-cover transition-transform duration-700 ease-glide group-hover:scale-[1.02]" />
          <span className="absolute bottom-4 left-4 inline-flex min-h-12 items-center gap-3 rounded-[5px] bg-volt px-5 font-semibold text-white transition-colors group-hover:bg-[#4a72ff]">
            <Play aria-hidden="true" className="size-4 fill-current" />
            Play, {video.duration}
          </span>
        </button>
      )}
    </div>
  );
}
