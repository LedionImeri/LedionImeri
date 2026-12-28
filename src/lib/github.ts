import { github } from "@/data/github";
import snapshot from "@/data/github-snapshot.json";

export interface Repo {
  name: string;
  language: string | null;
  stars: number;
  forks: number;
  pushedAt: string;
  url: string;
}

export interface GitHubData {
  live: boolean;
  publicRepos: number;
  followers: number;
  stars: number;
  repos: Repo[];
  languages: { name: string; count: number }[];
}

export interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

const HOUR = 3600;

/** Runs on the server only. The token, if there is one, never reaches the browser. */
async function api<T>(path: string): Promise<T> {
  const token = process.env.GITHUB_TOKEN;
  const res = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    next: { revalidate: HOUR },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`GitHub API ${res.status}`);
  return res.json() as Promise<T>;
}

interface ApiRepo {
  name: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  html_url: string;
  fork: boolean;
}

function summarize(live: boolean, publicRepos: number, followers: number, repos: Repo[]): GitHubData {
  const counts = new Map<string, number>();
  for (const r of repos) if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
  return {
    live,
    publicRepos,
    followers,
    stars: repos.reduce((sum, r) => sum + r.stars, 0),
    repos,
    languages: [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count),
  };
}

/** Live numbers, refreshed hourly. Falls back to a saved snapshot if GitHub can't be reached. */
export async function getGitHub(): Promise<GitHubData> {
  try {
    const [user, repos] = await Promise.all([
      api<{ public_repos: number; followers: number }>(`/users/${github.username}`),
      api<ApiRepo[]>(`/users/${github.username}/repos?per_page=100&sort=pushed`),
    ]);
    return summarize(
      true,
      user.public_repos,
      user.followers,
      repos
        .filter((r) => !r.fork)
        .map((r) => ({ name: r.name, language: r.language, stars: r.stargazers_count, forks: r.forks_count, pushedAt: r.pushed_at, url: r.html_url })),
    );
  } catch {
    return summarize(false, snapshot.publicRepos, snapshot.followers, snapshot.repos);
  }
}

/** Public contribution calendar. Returns null when unavailable, and the page leaves it out. */
export async function getContributions(): Promise<ContributionDay[] | null> {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${github.username}?y=last`, {
      next: { revalidate: 6 * HOUR },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { contributions?: ContributionDay[] };
    const days = data.contributions?.filter((d) => d.date >= github.since) ?? [];
    return days.length > 0 ? days : null;
  } catch {
    return null;
  }
}
