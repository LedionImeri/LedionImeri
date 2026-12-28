import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BeyondStage } from "@/components/sections/BeyondStage";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Code } from "@/components/ui/Code";
import { beyond } from "@/data/beyond";
import { getProject } from "@/data/projects";

export function Beyond() {
  const code = getProject("visitkosova")!.underside!.code;

  return (
    <section id="beyond-the-code" aria-labelledby="beyond-title" className="border-t border-line">
      <div className="shell pt-[clamp(5.5rem,11vw,10rem)]">
        <h2 id="beyond-title" className="display text-[clamp(2.6rem,9.4vw,9.25rem)] uppercase leading-[0.9]">
          Beyond the code
        </h2>
        <p className="mt-8 max-w-xl text-lg">{beyond.intro}</p>
      </div>
      <BeyondStage
        frames={{
          idea: <Idea />,
          design: <Design />,
          development: (
            <div className="ruled h-full overflow-hidden p-[4cqw]">
              <p className="font-mono text-[max(0.7rem,1.4cqw)] text-volt-soft">{code.file}</p>
              <Code source={code.source} language={code.language} className="mt-[1.6cqw] text-[max(0.66rem,1.52cqw)] leading-[1.62]" />
            </div>
          ),
          deployment: <Deployment />,
          product: <Product />,
        }}
      />
    </section>
  );
}

function Idea() {
  return (
    <div className="flex h-full flex-col justify-between bg-[#eceae4] p-[6cqw] text-[#1a1b1e]">
      <p className="display-sm max-w-[15em] text-[6cqw] font-medium leading-[1.08]">{beyond.brief.sentence}</p>
      <ul className="space-y-[1.1cqw] text-[max(0.82rem,2cqw)]">
        {beyond.brief.needs.map((n) => (
          <li key={n} className="flex items-center gap-[1.6cqw] border-t border-[#1a1b1e]/20 pt-[1.1cqw]">
            {n}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Same proportions as the finished homepage, so the last frame lands exactly on top of it. */
function Design() {
  const box = "absolute border-[1.5px] border-volt-soft/70";
  const tag = "absolute font-mono text-[max(0.6rem,1.25cqw)] text-volt-soft";
  return (
    <div className="ruled relative h-full">
      <span className={`${box} left-[7.8%] top-[2.4%] h-[4.2%] w-[8.5%]`} />
      <span className={`${box} left-[22%] top-[3%] h-[3%] w-[45%]`} />
      <span className={`${box} left-[82%] top-[2.2%] h-[4.8%] w-[10.4%] bg-volt-soft/25`} />
      <span className={`${box} left-[7.8%] top-[33%] h-[10.5%] w-[37%]`} />
      <span className={`${box} left-[7.8%] top-[45.5%] h-[10.5%] w-[51%]`} />
      <span className={tag} style={{ left: "61%", top: "48%" }}>
        headline, serif
      </span>
      <span className={`${box} left-[7.8%] top-[61%] h-[6.5%] w-[44%] border-dashed`} />
      <span className={`${box} left-[7.8%] top-[72%] h-[6%] w-[17.5%] bg-volt-soft/25`} />
      <span className={`${box} left-[27%] top-[72%] h-[6%] w-[13%]`} />
      <span className={tag} style={{ left: "42.5%", top: "73.4%" }}>
        one clear first click
      </span>
      {[7.8, 19, 30.5, 41.5].map((l) => (
        <span key={l} className={`${box} top-[89.5%] h-[6%] w-[8.5%]`} style={{ left: `${l}%` }} />
      ))}
      <div className="absolute right-[7.5%] top-[16%] flex flex-col gap-[1cqw]">
        {beyond.palette.map((c) => (
          <span key={c.value} className="flex items-center gap-[1.2cqw] font-mono text-[max(0.6rem,1.25cqw)] text-mist">
            <span className="size-[4.4cqw] rounded-[0.4cqw] border border-white/15" style={{ background: c.value }} />
            {c.name}
          </span>
        ))}
      </div>
    </div>
  );
}

function Deployment() {
  return (
    <div className="flex h-full flex-col justify-center bg-[#111215] px-[5cqw] sm:px-[7cqw]">
      <ol className="relative grid grid-cols-3">
        <span aria-hidden="true" className="absolute left-0 right-[calc(33.33%-3.6cqw)] top-[3.6cqw] h-px bg-line" />
        <span aria-hidden="true" className="absolute left-0 right-[calc(33.33%-3.6cqw)] top-[3.6cqw] h-px origin-left scale-x-0 bg-volt-soft transition-transform delay-300 duration-[1400ms] ease-glide group-data-[active=true]/frame:scale-x-100" />
        {beyond.pipeline.map((p, i) => (
          <li key={p.name} className="relative">
            <span
              className="relative grid size-[7.2cqw] place-items-center rounded-[1cqw] border border-line bg-slate text-fog transition-colors duration-500 group-data-[active=true]/frame:border-volt-soft group-data-[active=true]/frame:text-paper"
              style={{ transitionDelay: `${300 + i * 500}ms` }}
            >
              {i === 0 ? <BrandIcon name="github" className="size-[3.4cqw]" /> : i === 1 ? <BrandIcon name="vercel" className="size-[3cqw]" /> : <ArrowUpRight aria-hidden="true" className="size-[3.6cqw]" />}
            </span>
            <p className="display-sm mt-[2.4cqw] text-[max(0.95rem,2.8cqw)] text-paper">{p.name}</p>
            <p className="mt-[0.6cqw] font-mono text-[max(0.58rem,1.4cqw)] whitespace-nowrap text-fog">{p.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Product() {
  return (
    <div className="relative h-full">
      <Image src="/projects/visitkosova-home.webp" alt="The finished VisitKosova homepage" fill sizes="(min-width: 1024px) 60vw, 94vw" quality={85} className="object-cover object-top" />
      <a
        href={beyond.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 right-4 inline-flex min-h-11 items-center gap-2 rounded-[5px] bg-volt px-4 text-[0.95rem] font-semibold text-white transition-colors hover:bg-[#4a72ff]"
      >
        Open the site
        <ArrowUpRight aria-hidden="true" className="size-4" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  );
}
