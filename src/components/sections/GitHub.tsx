import { Star } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { github } from "@/data/github";
import { getContributions, getGitHub, type ContributionDay } from "@/lib/github";

const url = `https://github.com/${github.username}`;
const languageShade = ["bg-volt", "bg-volt-soft", "bg-[#c3d0ff]", "bg-[#7b8190]", "bg-[#4b505b]", "bg-[#363a43]"];
const formatDay = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const formatMonth = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });

export async function GitHub() {
  const [data, days] = await Promise.all([getGitHub(), getContributions()]);
  const total = data.languages.reduce((n, l) => n + l.count, 0);
  const selected = github.selected.flatMap((s) => {
    const repo = data.repos.find((r) => r.name === s.repo);
    return repo ? [{ ...repo, description: s.description }] : [];
  });

  return (
    <section id="github" aria-labelledby="github-title" className="section border-t border-line bg-coal">
      <div className="shell">
        <SectionHeading id="github-title" title="The source is open">
          <a href={url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 text-paper">
            <BrandIcon name="github" className="size-7" />
            <span className="textlink">github.com/{github.username}</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </SectionHeading>

        <div className="mt-14 grid gap-x-12 gap-y-14 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <dl className="grid grid-cols-3 gap-6">
              {[
                ["Public repositories", data.publicRepos],
                ["Stars", data.stars],
                ["Followers", data.followers],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 text-[0.95rem] leading-snug text-fog">{label}</dt>
                  <dd className="display text-[clamp(2.4rem,4vw,3.6rem)] text-paper tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-12 text-[0.95rem] text-fog">Main language, by repository</h3>
            <div aria-hidden="true" className="mt-3 flex h-3 gap-0.5 overflow-hidden rounded-[3px]">
              {data.languages.map((l, i) => (
                <span key={l.name} className={languageShade[i] ?? "bg-line"} style={{ width: `${(l.count / total) * 100}%` }} />
              ))}
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.95rem]">
              {data.languages.map((l, i) => (
                <li key={l.name} className="flex items-center gap-2">
                  <span aria-hidden="true" className={`size-2.5 rounded-[2px] ${languageShade[i] ?? "bg-line"}`} />
                  {l.name} <span className="text-fog tabular-nums">{l.count}</span>
                </li>
              ))}
            </ul>

            {days ? <Calendar days={days} /> : null}
          </div>

          <ul className="border-t border-line lg:col-span-7">
            {selected.map((r) => (
              <li key={r.name} className="border-b border-line">
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="group grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline">
                  <span>
                    <span className="block font-semibold break-words text-paper transition-colors group-hover:text-volt-soft">{r.name.replace(/-+$/, "").replaceAll("-", " ")}</span>
                    <span className="mt-0.5 block text-[0.98rem]">{r.description}</span>
                  </span>
                  <span className="flex items-center gap-4 text-[0.95rem] text-fog sm:justify-end">
                    {r.stars > 0 ? (
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Star aria-hidden="true" className="size-3.5" />
                        {r.stars}
                        <span className="sr-only">stars</span>
                      </span>
                    ) : null}
                    <span className="whitespace-nowrap">{r.language}</span>
                    <span className="whitespace-nowrap">{formatMonth.format(new Date(r.pushedAt))}</span>
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
            <li className="pt-6">
              <ExternalLink href={`${url}?tab=repositories`}>All repositories</ExternalLink>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

const levels = ["bg-slate", "bg-[#1d2f73]", "bg-[#2746b8]", "bg-volt", "bg-volt-soft"];

function Calendar({ days }: { days: ContributionDay[] }) {
  const total = days.reduce((n, d) => n + d.count, 0);
  const offset = (new Date(`${days[0]!.date}T00:00:00Z`).getUTCDay() + 6) % 7;
  const label = `${total} contributions since ${formatDay.format(new Date(`${days[0]!.date}T00:00:00Z`))}`;
  return (
    <figure className="mt-12">
      <figcaption className="text-[0.95rem] text-fog">{label}</figcaption>
      <div role="img" aria-label={label} className="mt-3 grid grid-flow-col grid-rows-7 justify-start gap-1 overflow-hidden">
        {Array.from({ length: offset }, (_, i) => (
          <span key={`pad-${i}`} />
        ))}
        {days.map((d) => (
          <span
            key={d.date}
            title={`${d.count} on ${formatDay.format(new Date(`${d.date}T00:00:00Z`))}`}
            className={`size-[clamp(0.8rem,1.5vw,1.15rem)] rounded-[3px] ${levels[d.level] ?? levels[0]}`}
          />
        ))}
      </div>
    </figure>
  );
}
