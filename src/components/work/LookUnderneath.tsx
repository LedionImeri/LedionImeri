"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Layers2, X } from "lucide-react";

/**
 * A project's interface on top, its real source underneath.
 * With a mouse, a lens follows the pointer. The button opens the layer fully, for touch and keyboard.
 */
export function LookUnderneath({ surface, underside, caption, name }: { surface: ReactNode; underside: ReactNode; caption: string; name: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState(false);

  const track = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !root.current) return;
    const r = root.current.getBoundingClientRect();
    root.current.style.setProperty("--x", `${e.clientX - r.left}px`);
    root.current.style.setProperty("--y", `${e.clientY - r.top}px`);
    setHover(!(e.target as HTMLElement).closest("button"));
  };

  return (
    <div ref={root} className="lens @container relative h-full" data-hover={hover && !open} data-open={open} onPointerMove={track} onPointerLeave={() => setHover(false)}>
      {surface}
      <div className="lens-under ruled absolute inset-0 overflow-hidden" inert={!open} aria-hidden={!open}>
        {underside}
        <p className="absolute inset-x-0 bottom-0 bg-[#0f1320]/95 px-5 pb-18 pt-4 text-[0.95rem] text-mist sm:pb-5 sm:pr-64 md:px-8 md:pr-72">{caption}</p>
      </div>
      <span aria-hidden="true" className="lens-ring" />
      <button
        type="button"
        aria-pressed={open}
        aria-label={open ? `Show the ${name} interface` : `Look underneath ${name}: show its code and data`}
        onClick={() => setOpen(!open)}
        className="absolute bottom-3 right-3 z-10 inline-flex min-h-11 items-center gap-2 rounded-[5px] border border-white/15 bg-ink/80 px-4 text-[0.95rem] font-semibold text-paper backdrop-blur-md transition-colors hover:border-volt hover:bg-volt md:bottom-4 md:right-4"
      >
        {open ? <X aria-hidden="true" className="size-4" /> : <Layers2 aria-hidden="true" className="size-4" />}
        {open ? "Back to the interface" : "Look underneath"}
      </button>
    </div>
  );
}
