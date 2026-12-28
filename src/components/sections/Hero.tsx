import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { LayerStack } from "@/components/sections/LayerStack";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ButtonLink } from "@/components/ui/Button";
import { Code } from "@/components/ui/Code";
import { TableSketch } from "@/components/ui/TableSketch";
import { profile } from "@/data/profile";
import { getProject } from "@/data/projects";
import { socials } from "@/data/socials";

export function Hero() {
  const events = getProject("lemboevents")!;
  const under = events.underside!;

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-18">
      <div className="shell grid items-center gap-x-8 gap-y-14 pb-16 pt-12 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-12 lg:py-10">
        <div className="relative z-10 lg:col-span-6">
          <h1 id="hero-title" className="display -ml-[0.055em] text-[clamp(3.4rem,8.6vw,8.25rem)] leading-[0.88]">
            {profile.name.split(" ").map((w) => (
              <span key={w} className="block">
                {w}{" "}
              </span>
            ))}
          </h1>
          <p className="display-sm mt-7 text-lg text-paper sm:text-xl">
            {profile.title.split(" | ").map((part, i) => (
              <span key={part} className="inline-block whitespace-pre">
                {i > 0 ? <span className="hidden sm:inline">| </span> : null}
                {part}{" "}
              </span>
            ))}
          </p>
          <p className="mt-4 max-w-[33rem] text-lg text-mist">{profile.intro}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="#work">
              Explore My Work
              <ArrowDown aria-hidden="true" className="size-[1.15em] transition-transform duration-300 group-hover/btn:translate-y-0.5" />
            </ButtonLink>
            <ButtonLink href="#contact" variant="outline">
              Contact Me
            </ButtonLink>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ul className="-ml-3 flex">
              {socials.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab)`}
                    className="grid size-11 place-items-center text-fog transition-colors hover:text-paper"
                  >
                    <BrandIcon name={s.id} />
                  </a>
                </li>
              ))}
            </ul>
            {profile.availability ? <p className="text-[0.95rem] text-fog">{profile.availability}</p> : null}
          </div>
        </div>

        <div className="lg:col-span-6">
          <LayerStack
            surface={
              <Image
                src="/projects/lemboevents-check-in.webp"
                alt="LemboEvents check-in screen: a scanned QR code and the message Ticket Valid"
                fill
                preload
                quality={85}
                sizes="(min-width: 1024px) 50vw, 92vw"
                className="object-cover object-top"
              />
            }
            logic={<Code source={under.code.source} language={under.code.language} className="p-[3.2cqw] text-[1.72cqw] leading-[1.6]" />}
            data={
              <div className="flex h-full items-center justify-center gap-[5cqw] text-[2.3cqw]">
                {under.tables?.map((t) => <TableSketch key={t.name} table={t} />)}
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
}
