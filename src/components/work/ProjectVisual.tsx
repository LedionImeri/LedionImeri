import Image from "next/image";
import { LookUnderneath } from "@/components/work/LookUnderneath";
import { TitleCard } from "@/components/work/TitleCard";
import { Code } from "@/components/ui/Code";
import { TableSketch } from "@/components/ui/TableSketch";
import type { CSSProperties } from "react";
import type { Project } from "@/types";

/** Largest type size, in container widths, at which an excerpt fits beside its tables. */
function fitCode(source: string, frameHeight: number) {
  const lines = source.split("\n");
  const longest = Math.max(...lines.map((l) => l.length));
  return Math.min(1.7, 72 / (longest * 0.6), (frameHeight - 13) / (lines.length * 1.6)).toFixed(2);
}

export function ProjectVisual({ project, sizes, eager = false }: { project: Project; sizes: string; eager?: boolean }) {
  const { cover, underside } = project;
  const surface = cover ? (
    <Image src={cover.src} alt={cover.alt} fill sizes={sizes} quality={85} preload={eager} className="object-cover object-top" />
  ) : (
    <TitleCard />
  );

  if (!underside) return surface;

  return (
    <LookUnderneath
      name={project.name}
      caption={underside.caption}
      surface={surface}
      underside={
        <div className="flex h-full gap-[3cqw] p-5 lg:p-[2.6cqw]" style={{ "--fit": `${fitCode(underside.code.source, project.layout === "wide" ? 50 : 62)}cqw` } as CSSProperties}>
          <div className="min-w-0 shrink-0 max-lg:w-full">
            <p className="font-mono text-[max(0.72rem,1.15cqw)] text-volt-soft">{underside.code.file}</p>
            <Code source={underside.code.source} language={underside.code.language} className="mt-[1.2cqw] text-[max(0.66rem,var(--fit))] leading-[1.6]" />
          </div>
          <div className="hidden min-w-0 flex-1 flex-wrap content-start items-start justify-evenly gap-[2cqw] pt-[2.6cqw] text-[1.3cqw] lg:flex">
            {underside.tables?.map((t) => <TableSketch key={t.name} table={t} />)}
          </div>
        </div>
      }
    />
  );
}
