import { Info } from "lucide-react";

/** Says plainly what a visitor must know before opening a project, e.g. that it is a demonstration. */
export function ProjectNotice({ children, className = "" }: { children: string; className?: string }) {
  return (
    <p className={`flex gap-3 rounded-[5px] border border-line bg-slate px-4 py-3 text-[0.95rem] text-paper ${className}`}>
      <Info aria-hidden="true" className="mt-[0.2em] size-4 shrink-0 text-volt-soft" />
      {children}
    </p>
  );
}
