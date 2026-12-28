import type { ReactNode } from "react";

export function SectionHeading({ id, title, children }: { id: string; title: string; children?: ReactNode }) {
  return (
    <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
      <h2 id={id} className="display text-[clamp(2.25rem,5.2vw,4.75rem)] lg:col-span-8">
        {title}
      </h2>
      {children ? <div className="max-w-md text-fog lg:col-span-4">{children}</div> : null}
    </div>
  );
}
