import { ExternalLink } from "@/components/ui/ExternalLink";
import type { ProjectLinks as Links } from "@/types";

const labels: { key: keyof Links; label: string }[] = [
  { key: "live", label: "Live site" },
  { key: "repo", label: "GitHub" },
  { key: "video", label: "YouTube" },
  { key: "report", label: "Diploma paper" },
];

export function ProjectLinks({ links, className = "" }: { links: Links; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-1 ${className}`}>
      {labels.map(({ key, label }) => {
        const href = links[key];
        return href ? (
          <li key={key}>
            <ExternalLink href={href}>{label}</ExternalLink>
          </li>
        ) : null;
      })}
    </ul>
  );
}
