"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Maximize2 } from "lucide-react";
import { Lightbox } from "@/components/ui/Lightbox";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certificates, certificateSrc } from "@/data/certificates";
import { education } from "@/data/education";

export function Education() {
  const sorted = useMemo(() => [...certificates].sort((a, b) => b.sortDate.localeCompare(a.sortDate)), []);
  const degree = education.find((d) => d.diploma);
  const others = education.filter((d) => d !== degree);
  const diploma = degree?.diploma;
  const gallery = useMemo(() => (diploma ? [diploma, ...sorted] : sorted), [diploma, sorted]);
  const offset = diploma ? 1 : 0;

  const [preview, setPreview] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const shown = sorted[preview];

  return (
    <section id="education" aria-labelledby="education-title" className="section border-t border-line bg-coal">
      <div className="shell">
        <SectionHeading id="education-title" title="Education and certificates" />

        {degree && diploma ? (
          <div className="mt-14 grid gap-x-12 gap-y-10 lg:mt-20 lg:grid-cols-12 lg:items-center">
            <button type="button" onClick={() => setOpen(0)} aria-label="Open the diploma" className="group relative block overflow-hidden rounded-md lg:col-span-7">
              <Image
                src={certificateSrc(diploma)}
                alt="University diploma of Ledion Imeri, Professional Bachelor in Programming, AAB College"
                width={diploma.width}
                height={diploma.height}
                sizes="(min-width: 1408px) 740px, (min-width: 1024px) 56vw, 94vw"
                quality={85}
                className="w-full transition-transform duration-700 ease-glide group-hover:scale-[1.025]"
              />
              <OpenHint />
            </button>
            <div className="lg:col-span-5">
              <p className="text-fog">
                {degree.institution}, {degree.period}
              </p>
              <h3 className="display mt-3 text-[clamp(1.9rem,3.2vw,3rem)] leading-[1.04]">{degree.title}</h3>
              <p className="mt-5 max-w-md">{degree.description}</p>
              <dl className="mt-8 grid max-w-md grid-cols-2 gap-x-8 border-t border-line">
                {degree.facts?.map((f) => (
                  <div key={f.label} className="border-b border-line py-3.5">
                    <dt className="text-[0.95rem] text-fog">{f.label}</dt>
                    <dd className="font-semibold text-paper">{f.value}</dd>
                  </div>
                ))}
              </dl>
              {others.map((d) => (
                <div key={d.title} className="mt-8 border-l-2 border-volt pl-5">
                  <h3 className="display-sm text-xl">{d.title}</h3>
                  <p className="mt-1 text-[0.98rem]">
                    {d.institution}. {d.status}.
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <h3 className="display-sm mt-24 text-2xl sm:text-3xl lg:mt-36">Certificates and training</h3>
        <div className="mt-8 grid gap-x-12 lg:grid-cols-12">
          <ol className="relative lg:col-span-7">
            <span aria-hidden="true" className="absolute bottom-8 left-[7px] top-8 w-0.5 bg-line" />
            {sorted.map((c, i) => {
              const on = i === preview;
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => setOpen(i + offset)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setPreview(i)}
                    onFocus={() => setPreview(i)}
                    className="group relative grid w-full gap-x-6 gap-y-3 py-5 pl-10 text-left sm:grid-cols-[1fr_7rem] lg:grid-cols-1"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-[1.75rem] size-4 rounded-full border-2 ring-[6px] ring-coal transition-colors duration-300 ${on ? "border-volt bg-volt" : "border-fog bg-coal"}`}
                    />
                    <span>
                      <span className="block text-[0.95rem] text-fog">
                        {c.date}, {c.kind.toLowerCase()}
                      </span>
                      <span className={`display-sm mt-1 block text-lg transition-colors duration-300 lg:text-xl ${on ? "text-paper" : "text-mist"}`}>{c.title}</span>
                      <span className="mt-1 block text-[0.98rem] text-fog">{c.issuer}</span>
                    </span>
                    <span className="relative block aspect-[1.42] w-full max-w-72 overflow-hidden rounded-[4px] sm:w-28 lg:hidden">
                      <Image src={certificateSrc(c)} alt="" fill sizes="(min-width: 640px) 112px, 288px" className="object-cover" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {shown ? (
            <div className="hidden lg:col-span-5 lg:block">
              <div className="sticky top-28 pt-5">
                <button type="button" onClick={() => setOpen(preview + offset)} aria-label={`Open certificate: ${shown.title}`} className="group relative block aspect-[1.42] w-full overflow-hidden rounded-md bg-slate">
                  {sorted.map((c, i) => (
                    <Image
                      key={c.id}
                      src={certificateSrc(c)}
                      alt=""
                      fill
                      sizes="(min-width: 1408px) 520px, 40vw"
                      className={`object-cover transition-[opacity,transform] duration-500 ease-glide ${i === preview ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`}
                    />
                  ))}
                  <OpenHint />
                </button>
                <p className="mt-5 min-h-20 max-w-md">{shown.description}</p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
      <Lightbox items={gallery} index={open} onChange={setOpen} />
    </section>
  );
}

function OpenHint() {
  return (
    <span aria-hidden="true" className="absolute bottom-3 right-3 grid size-11 place-items-center rounded-[5px] bg-ink/80 text-paper backdrop-blur-md transition-colors duration-300 group-hover:bg-volt">
      <Maximize2 className="size-4" />
    </span>
  );
}
