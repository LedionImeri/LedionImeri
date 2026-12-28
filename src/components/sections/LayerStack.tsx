"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";

type LayerId = "surface" | "logic" | "data";

const layers: { id: LayerId; label: string; note: string }[] = [
  { id: "surface", label: "Interface", note: "The door scans a ticket" },
  { id: "logic", label: "Logic", note: "The server checks the signature" },
  { id: "data", label: "Data", note: "The database allows it once" },
];

/** Height of each plane above the base, in container-width units. */
const height: Record<LayerId, number> = { surface: 1, logic: 0, data: -1 };

const spring = { type: "spring", stiffness: 90, damping: 20, mass: 0.9 } as const;

/**
 * One real feature pulled apart into the three layers it is made of.
 * Selecting a layer turns it to face the reader.
 */
export function LayerStack(content: Record<LayerId, ReactNode>) {
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const [focus, setFocus] = useState<LayerId | null>(null);

  /** Distance between planes follows the width of the stack, so it looks the same on a phone. */
  const [gap, setGap] = useState(150);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const watch = new ResizeObserver(() => setGap(el.offsetWidth * 0.235));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  const px = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const py = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const tiltX = useTransform(py, (v) => v * -7);
  const tiltZ = useTransform(px, (v) => v * 9);

  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end start"] });
  const spread = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 9]);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || focus || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const settle = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div ref={root} onPointerMove={onMove} onPointerLeave={settle}>
      <div className="@container relative" style={{ perspective: "1800px" }}>
        <div className="grid aspect-[1/0.86] place-items-center">
          <motion.div className="w-[86%]" style={{ transformStyle: "preserve-3d", rotateX: tiltX, rotateZ: tiltZ }}>
            <motion.div
              className="relative aspect-[16/10] w-full"
              style={{ transformStyle: "preserve-3d" }}
              initial={reduced ? false : { rotateX: 30, rotateZ: -12, scale: 0.86 }}
              animate={focus ? { rotateX: 0, rotateZ: 0, scale: 1.1 } : { rotateX: 56, rotateZ: -34, scale: 0.9 }}
              transition={reduced ? { duration: 0 } : spring}
            >
              {[...layers].reverse().map(({ id, label }) => (
                <Plane key={id} id={id} label={label} focus={focus} gap={gap} spread={spread} reduced={Boolean(reduced)} onPick={() => setFocus(focus === id ? null : id)}>
                  {content[id]}
                </Plane>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div role="group" aria-label="One ticket scan in LemboEvents, layer by layer" className="grid grid-cols-3 border-t border-line">
        {layers.map(({ id, label, note }) => (
          <button
            key={id}
            type="button"
            aria-pressed={focus === id}
            onClick={() => setFocus(focus === id ? null : id)}
            onPointerEnter={settle}
            className="group relative flex flex-col items-start justify-start pr-4 pt-4 text-left"
          >
            <span
              aria-hidden="true"
              className={`absolute -top-px left-0 h-0.5 bg-volt transition-[width] duration-500 ease-glide ${focus === id ? "w-full" : "w-0 group-hover:w-8"}`}
            />
            <span className={`display-sm block text-base transition-colors ${focus === id ? "text-paper" : "text-mist group-hover:text-paper"}`}>{label}</span>
            <span className="mt-1 block text-sm leading-snug text-fog">{note}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Plane({
  id,
  label,
  focus,
  gap,
  spread,
  reduced,
  onPick,
  children,
}: {
  id: LayerId;
  label: string;
  focus: LayerId | null;
  gap: number;
  spread: MotionValue<number>;
  reduced: boolean;
  onPick: () => void;
  children: ReactNode;
}) {
  const facing = focus === id;
  const lift = useTransform(spread, (s) => `translateZ(${s * height[id]}cqw)`);

  return (
    <motion.div className="absolute inset-0" style={{ transform: lift, transformStyle: "preserve-3d", pointerEvents: focus && !facing ? "none" : "auto" }}>
      <motion.div
        onClick={onPick}
        title={facing ? "Back to all layers" : `Look at the ${label.toLowerCase()} layer`}
        className={`absolute inset-0 cursor-pointer overflow-hidden rounded-[1cqw] border shadow-[0_3cqw_6cqw_rgb(0_0_0/0.5)] transition-colors ${
          id === "surface" ? "border-white/20 bg-[#faf6ee]" : "ruled border-[#33405f] hover:border-volt-soft"
        }`}
        initial={reduced ? false : { z: 0, opacity: id === "surface" ? 1 : 0 }}
        animate={{ z: focus ? 0 : height[id] * gap, opacity: focus && !facing ? 0 : 1 }}
        transition={reduced ? { duration: 0 } : { ...spring, delay: focus === null ? 0.15 : 0 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
