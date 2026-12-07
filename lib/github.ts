import { site } from './data';

/** Lowercase repo name -> ISO date of the latest push. Empty when GitHub is unreachable. */
export async function getPushedAt(): Promise<Record<string, string>> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  try {
    const res = await fetch(`https://api.github.com/users/${site.githubUser}/repos?per_page=100`, {
      headers,
      next: { revalidate: 3600 },
    });
    if (!res.ok) return {};
    const repos: { name: string; pushed_at: string }[] = await res.json();
    return Object.fromEntries(repos.map((r) => [r.name.toLowerCase(), r.pushed_at]));
  } catch {
    return {};
  }
}
