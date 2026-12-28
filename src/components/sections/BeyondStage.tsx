"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { beyond } from "@/data/beyond";

type StageId = (typeof beyond.stages)[number]["id"];
const count = beyond.stages.length;

/**
 * Pinned while the reader scrolls through five stages. Each frame wipes up over the one before it,
 * tied directly to scroll position, so the reader is the one turning the idea into a product.
 */
export function BeyondStage({ frames }: { frames: Record<StageId, ReactNode> }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.max(0, Math.min(count - 1, Math.floor(p * count + 0.1))));
  });

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const start = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: start + (el.offsetHeight - window.innerHeight) * ((i + 0.45) / count) });
  };

  const current = beyond.stages[active]!;

  return (
    <div ref={track} className="relative h-[420vh]">
      <div className="sticky top-0 flex h-svh items-center pt-18">
        <div className="shell grid w-full gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <ol className="flex gap-2 lg:block">
              {beyond.stages.map((s, i) => (
                <li key={s.id} className="flex-1">
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={i === active ? "step" : undefined}
                    className="group flex w-full items-center gap-4 py-4 text-left lg:py-1.5"
                  >
                    <Meter progress={scrollYProgress} index={i} />
                    <span
                      className={`display hidden text-[clamp(1.5rem,2.7vw,2.6rem)] transition-colors duration-500 lg:block ${
                        i === active ? "text-paper" : "text-[#5d626c] group-hover:text-fog"
                      }`}
                    >
                      {s.name}
                    </span>
                    <span className="sr-only lg:hidden">{s.name}</span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="min-h-[9.5rem] lg:mt-6 lg:min-h-[8rem] lg:pl-10" aria-live="polite">
              <p className="display text-3xl text-paper lg:hidden">{current.name}</p>
              <motion.p key={current.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mt-3 max-w-sm">
                {current.body}
              </motion.p>
            </div>
          </div>

          <div className="@container relative aspect-[16/10] overflow-hidden rounded-md border border-line bg-slate lg:col-span-8">
            {beyond.stages.map((s, i) => (
              <Frame key={s.id} index={i} active={i === active} progress={scrollYProgress}>
                {frames[s.id]}
              </Frame>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Fills as its stage is scrolled through: a vertical bar on desktop, a segment on small screens. */
function Meter({ progress, index }: { progress: MotionValue<number>; index: number }) {
  const fill = useTransform(progress, [index / count, (index + 1) / count], [0, 1]);
  const scale = useTransform(fill, (v) => `${v * 100}%`);
  return (
    <span aria-hidden="true" className="relative block h-1 w-full shrink-0 overflow-hidden rounded-full bg-line lg:h-10 lg:w-1">
      <motion.span className="absolute inset-y-0 left-0 bg-volt lg:hidden" style={{ width: scale }} />
      <motion.span className="absolute inset-x-0 top-0 hidden bg-volt lg:block" style={{ height: scale }} />
    </span>
  );
}

function Frame({ index, active, progress, children }: { index: number; active: boolean; progress: MotionValue<number>; children: ReactNode }) {
  const at = index / count;
  const top = useTransform(progress, [at - 0.055, at + 0.02], [100, 0]);
  const clipPath = useTransform(top, (v) => (index === 0 ? "inset(0% 0% 0% 0%)" : `inset(${v}% 0% 0% 0%)`));
  const edge = useTransform(top, (v) => `${v}%`);
  const edgeOpacity = useTransform(top, (v) => (index > 0 && v > 0 && v < 100 ? 1 : 0));
  return (
    <>
      <motion.div className="group/frame absolute inset-0" data-active={active} style={{ clipPath }} inert={!active}>
        {children}
      </motion.div>
      <motion.span aria-hidden="true" className="absolute inset-x-0 z-10 h-0.5 bg-volt-soft" style={{ top: edge, opacity: edgeOpacity }} />
    </>
  );
}
