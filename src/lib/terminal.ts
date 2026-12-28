import { certificates } from "@/data/certificates";
import { education } from "@/data/education";
import { github } from "@/data/github";
import { profile } from "@/data/profile";
import { moreProjects, projects } from "@/data/projects";
import { site } from "@/data/site";
import { skillGroups } from "@/data/skills";
import { socials } from "@/data/socials";

export interface Line {
  text: string;
  /** Left column, printed in the accent colour. */
  key?: string;
  href?: string;
  tone?: "muted" | "error";
}

export type Result = { type: "print"; lines: Line[] } | { type: "clear" } | { type: "open"; href: string; lines: Line[] };

export const commands: Record<string, string> = {
  help: "List the commands",
  about: "Who I am",
  projects: "What I’ve built",
  open: "Open a case study, e.g. open lemboevents",
  skills: "What I build with",
  education: "Degrees and certificates",
  github: "Where the source lives",
  contact: "How to reach me",
  clear: "Clear the screen",
};

const print = (...lines: Line[]): Result => ({ type: "print", lines });

export function run(input: string): Result {
  const [name = "", ...args] = input.trim().toLowerCase().split(/\s+/);

  switch (name) {
    case "help":
      return print(...Object.entries(commands).map(([key, text]) => ({ key, text })));
    case "about":
    case "whoami":
      return print({ text: `${profile.name}. ${profile.title}.` }, { text: profile.intro }, { text: profile.location, tone: "muted" });
    case "projects":
    case "ls":
      return print(
        ...projects.map((p) => ({ key: p.slug, text: p.tagline, href: `/work/${p.slug}` })),
        { text: `Also: ${moreProjects.map((p) => p.name).join(", ")}`, tone: "muted" },
        { text: "Type open and a name to read the case study.", tone: "muted" },
      );
    case "open": {
      const target = args[0];
      const project = target ? projects.find((p) => p.slug.startsWith(target)) : undefined;
      if (!project) {
        return print({ text: target ? `No case study called “${target}”. Try projects.` : "Open what? Try: open visitkosova", tone: "error" });
      }
      return { type: "open", href: `/work/${project.slug}`, lines: [{ text: `Opening ${project.name}…`, tone: "muted" }] };
    }
    case "skills":
      return print(...skillGroups.map((g) => ({ key: g.title.split(" ")[0]!.toLowerCase(), text: g.skills.map((s) => s.name).join(", ") })));
    case "education":
      return print(
        ...education.map((d) => ({ key: d.status === "Completed" ? "completed" : "current", text: `${d.title}, ${d.institution}` })),
        { key: "training", text: `${certificates.length} certificates and training programs`, href: "/#education" },
      );
    case "github":
      return print({ key: "profile", text: `github.com/${github.username}`, href: `https://github.com/${github.username}` }, ...github.selected.slice(0, 4).map((r) => ({ key: "repo", text: r.description, href: `https://github.com/${github.username}/${r.repo}` })));
    case "contact":
      return print({ key: "email", text: profile.email, href: `mailto:${profile.email}` }, ...socials.map((s) => ({ key: s.id, text: s.handle, href: s.url })));
    case "sudo":
      return print({ text: "Nice try. You already have access to everything here.", tone: "muted" });
    case "clear":
      return { type: "clear" };
    case "":
      return print();
    default:
      return print({ text: `Command not found: ${name}. Type help for the list.`, tone: "error" });
  }
}

/** First match for Tab completion, including project names after "open". */
export function complete(input: string): string {
  const value = input.toLowerCase();
  if (value.startsWith("open ")) {
    const rest = value.slice(5).trim();
    const hit = projects.find((p) => p.slug.startsWith(rest));
    return hit ? `open ${hit.slug}` : input;
  }
  return Object.keys(commands).find((c) => value && c.startsWith(value)) ?? input;
}

export const prompt = `visitor@${site.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\.com$/, "")}`;
