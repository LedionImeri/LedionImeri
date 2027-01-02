import { ArrowUpRight } from "lucide-react";
import { ButtonLink, type buttonStyles } from "@/components/ui/Button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import type { ProjectLinks as Links } from "@/types";

/** A link with a `button` style becomes a button where there is room for one. */
const labels: { key: keyof Links; label: string; button?: keyof typeof buttonStyles }[] = [
  { key: "live", label: "Live demo", button: "primary" },
  { key: "repo", label: "GitHub", button: "outline" },
  { key: "video", label: "YouTube" },
  { key: "report", label: "Diploma paper" },
];

interface Props {
  links: Links;
  /** Project name, read out so that repeated links can be told apart. */
  name: string;
  buttons?: boolean;
  className?: string;
}

export function ProjectLinks({ links, name, buttons = false, className = "" }: Props) {
  return (
    <ul className={`flex flex-wrap items-center ${buttons ? "gap-x-3 gap-y-3" : "gap-x-6 gap-y-1"} ${className}`}>
      {labels.map(({ key, label, button }) => {
        const href = links[key];
        if (!href) return null;
        return (
          <li key={key} className={buttons && !button ? "ml-2" : ""}>
            {buttons && button ? (
              <ButtonLink href={href} variant={button} target="_blank" rel="noopener noreferrer">
                {label}
                <span className="sr-only">of {name} (opens in a new tab)</span>
                <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </ButtonLink>
            ) : (
              <ExternalLink href={href}>
                {label}
                <span className="sr-only">: {name}</span>
              </ExternalLink>
            )}
          </li>
        );
      })}
    </ul>
  );
}
