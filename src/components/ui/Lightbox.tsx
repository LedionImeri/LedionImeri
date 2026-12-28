"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { certificateSrc } from "@/data/certificates";
import type { Certificate } from "@/types";

interface Props {
  items: Certificate[];
  index: number | null;
  onChange: (index: number | null) => void;
}

/** Native dialog: the browser handles focus trapping, Escape and returning focus. */
export function Lightbox({ items, index, onChange }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const item = index === null ? undefined : items[index];
  const open = item !== undefined;

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const step = (by: number) => {
    if (index !== null) onChange((index + by + items.length) % items.length);
  };

  const control = "grid size-12 place-items-center rounded-[5px] text-paper transition-colors hover:bg-slate";

  return (
    <dialog
      ref={dialog}
      aria-label={item?.title ?? "Certificate"}
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onChange(null);
      }}
      className="m-auto h-dvh max-h-none w-full max-w-none bg-transparent p-3 text-mist sm:p-6"
    >
      {item ? (
        <div className="pointer-events-none mx-auto flex h-full max-w-7xl flex-col">
          <div className="pointer-events-auto flex justify-end">
            <button type="button" onClick={() => onChange(null)} aria-label="Close" className={control}>
              <X aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="relative min-h-0 flex-1">
            <Image key={item.id} src={certificateSrc(item)} alt={`${item.title}, issued by ${item.issuer}`} fill sizes="95vw" quality={85} className="object-contain" />
          </div>
          <div className="pointer-events-auto flex items-end justify-between gap-6 pt-4">
            <div aria-live="polite">
              <p className="font-semibold text-paper">{item.title}</p>
              <p className="text-[0.95rem] text-fog">
                {item.issuer}, {item.date}
              </p>
            </div>
            <div className="flex shrink-0">
              <button type="button" onClick={() => step(-1)} aria-label="Previous certificate" className={control}>
                <ChevronLeft aria-hidden="true" className="size-6" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next certificate" className={control}>
                <ChevronRight aria-hidden="true" className="size-6" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
