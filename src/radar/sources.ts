/**
 * Radar fetchers. Each returns Observations and never throws: a failed source
 * is reported in `errors` so the report can say what it could not see.
 *
 *   github     — repos CREATED in the last N days per domain topic/query, by stars
 *                (the existing trending report sorts by total stars over pushed:>7d,
 *                which keeps surfacing the same giants every day)
 *   hf-papers  — Hugging Face Daily Papers (community-upvoted, links paper → repo)
 *   hf-models  — Hugging Face models by trendingScore, overall + per pipeline tag
 *                (links model → arxiv paper through its `arxiv:` tags)
 *   lab-feed   — RSS/Atom of research labs not covered by the web report
 */

import { sleep } from "../date.ts";
import type { DomainConfig, LabFeed, Observation, RadarSettings } from "./types.ts";

export interface SourceResult {
  observations: Observation[];
  errors: string[];
}

/** Models with fewer downloads are dropped as noise. */
export const MIN_MODEL_DOWNLOADS = 50;

const UA = "Mozilla/5.0 (compatible; agents-radar/1.0; +https://github.com/duanyytop/agents-radar)";

function daysAgoIso(days: number, now: Date): string {
  return new Date(now.getTime() - days * 86_400_000).toISOString().slice(0, 10);
}

function clip(s: string | null | undefined, n = 160): string {
  const t = (s ?? "").replace(/\s+/g, " ").trim();
  return t.length > n ? t.slice(0, n - 1) + "…" : t;
}

/** `https://github.com/Owner/Repo(.git)(/…)` → `gh:owner/repo`. */
export function githubKey(url: string | null | undefined): string | null {
  const m = (url ?? "").match(/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)/i);
  if (!m) return null;
  const repo = m[2]!.replace(/\.git$/i, "");
  return `gh:${m[1]!.toLowerCase()}/${repo.toLowerCase()}`;
}

// ---------------------------------------------------------------------------
// GitHub: newly created repos
// ---------------------------------------------------------------------------

interface GhSearchItem {
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  created_at: string;
  language: string | null;
  topics?: string[];
}

export function buildGithubQueries(d: DomainConfig, since: string, minStars: number): string[] {
  const suffix = ` created:>${since} stars:>=${minStars}`;
  return [
    ...d.githubTopics.map((t) => `topic:${t}${suffix}`),
    ...d.githubQueries.map((q) => `${q} in:name,description${suffix}`),
  ];
}

export async function fetchGithubNewRepos(s: RadarSettings, now = new Date()): Promise<SourceResult> {
  const out = new Map<string, Observation>();
  const errors: string[] = [];
  let token = process.env["GITHUB_TOKEN"];
  const since = daysAgoIso(s.githubWindowDays, now);

  // The search API allows 30 req/min authenticated, 10 unauthenticated.
  const jobs = s.domains.flatMap((d) =>
    buildGithubQueries(d, since, s.githubMinStars).map((q) => ({ d, q })),
  );
  for (const [i, { d, q }] of jobs.entries()) {
    if (i > 0) await sleep(token ? 2_200 : 6_500);
    const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars&order=desc&per_page=30`;
    try {
      const headers: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": UA };
      if (token) headers["Authorization"] = `Bearer ${token}`;
      let resp = await fetch(url, { headers });
      if (resp.status === 401 && token) {
        // A bad token should not cost us the source: search works anonymously, just slower.
        console.warn("  [radar/github] token rejected (401) — continuing unauthenticated");
        token = undefined;
        delete headers["Authorization"];
        resp = await fetch(url, { headers });
      }
      if (!resp.ok) {
        errors.push(`github "${q}": HTTP ${resp.status}`);
        continue;
      }
      const body = (await resp.json()) as { items?: GhSearchItem[] };
      for (const it of body.items ?? []) {
        const key = githubKey(it.html_url)!;
        const prev = out.get(key);
        if (prev) {
          if (!prev.fetchedFor.includes(d.id)) prev.fetchedFor.push(d.id);
          continue;
        }
        const topics = it.topics ?? [];
        out.set(key, {
          key,
          kind: "repo",
          source: "github",
          title: it.full_name,
          url: it.html_url,
          description: clip(it.description),
          metric: it.stargazers_count,
          createdAt: it.created_at,
          links: [],
          matchText: `${it.full_name} ${it.description ?? ""} ${topics.join(" ")}`,
          fetchedFor: [d.id],
          extra: it.language ?? undefined,
        });
      }
    } catch (err) {
      errors.push(`github "${q}": ${String(err)}`);
    }
  }
  return { observations: [...out.values()], errors };
}

// ---------------------------------------------------------------------------
// Hugging Face Daily Papers
// ---------------------------------------------------------------------------

interface HfDailyPaper {
  title?: string;
  publishedAt?: string;
  paper: {
    id: string;
    title: string;
    summary?: string;
    upvotes?: number;
    publishedAt?: string;
    githubRepo?: string | null;
    projectPage?: string | null;
    organization?: { fullname?: string; name?: string } | null;
  };
}

export function paperToObservation(p: HfDailyPaper): Observation {
  const gh = githubKey(p.paper.githubRepo);
  const org = p.paper.organization?.fullname ?? p.paper.organization?.name;
  return {
    key: `arxiv:${p.paper.id}`,
    kind: "paper",
    source: "hf-papers",
    title: p.paper.title,
    url: `https://huggingface.co/papers/${p.paper.id}`,
    description: clip(p.paper.summary, 220),
    metric: p.paper.upvotes ?? 0,
    createdAt: p.paper.publishedAt ?? p.publishedAt,
    links: gh ? [gh] : [],
    matchText: `${p.paper.title} ${p.paper.summary ?? ""}`,
    fetchedFor: [],
    extra: org,
  };
}

export async function fetchHfDailyPapers(s: RadarSettings, now = new Date()): Promise<SourceResult> {
  const out = new Map<string, Observation>();
  const errors: string[] = [];
  // Daily Papers are keyed by UTC submission day; today's list fills during the day.
  for (let i = 0; i < s.paperDays; i++) {
    const date = daysAgoIso(i, now);
    try {
      const resp = await fetch(`https://huggingface.co/api/daily_papers?date=${date}&limit=100`, {
        headers: { "User-Agent": UA },
      });
      if (!resp.ok) {
        errors.push(`hf-papers ${date}: HTTP ${resp.status}`);
        continue;
      }
      for (const p of (await resp.json()) as HfDailyPaper[]) {
        if (!p?.paper?.id) continue;
        const o = paperToObservation(p);
        const prev = out.get(o.key);
        if (!prev || (o.metric ?? 0) > (prev.metric ?? 0)) out.set(o.key, o);
      }
    } catch (err) {
      errors.push(`hf-papers ${date}: ${String(err)}`);
    }
  }
  return { observations: [...out.values()], errors };
}

// ---------------------------------------------------------------------------
// Hugging Face trending models
// ---------------------------------------------------------------------------

interface HfModel {
  id: string;
  likes?: number;
  downloads?: number;
  trendingScore?: number;
  pipeline_tag?: string;
  tags?: string[];
  createdAt?: string;
}

export function modelToObservation(m: HfModel, fetchedFor: string[] = []): Observation {
  const tags = m.tags ?? [];
  const links = tags
    .filter((t) => /^arxiv:\d{4}\.\d{4,5}$/.test(t))
    .map((t) => t.replace(/^arxiv:/, "arxiv:"));
  const base = tags.find((t) => /^base_model:[^:]+\/[^:]+$/.test(t))?.slice("base_model:".length);
  return {
    key: `hf:${m.id.toLowerCase()}`,
    kind: "model",
    source: "hf-models",
    title: m.id,
    url: `https://huggingface.co/${m.id}`,
    description: [
      m.pipeline_tag,
      m.downloads != null ? `${m.downloads.toLocaleString("en-US")} downloads` : "",
    ]
      .filter(Boolean)
      .join(" · "),
    metric: m.likes ?? 0,
    createdAt: m.createdAt,
    links,
    matchText: `${m.id} ${m.pipeline_tag ?? ""} ${tags.join(" ")}`,
    // Copy: callers pass one array per request, and fetchedFor is mutated when merging.
    fetchedFor: [...fetchedFor],
    extra: m.pipeline_tag,
    ...(base ? { baseModel: `hf:${base.toLowerCase()}` } : {}),
  };
}

/**
 * Fold fine-tunes/quantizations/adapters into their base model when the base is
 * trending too: nine Inkling-2-Mini GGUFs are one signal ("people are adopting
 * Inkling"), not nine rows.
 */
export function foldDerivatives(models: Observation[]): Observation[] {
  const byKey = new Map(models.map((m) => [m.key, m]));
  const counts = new Map<string, number>();
  const kept = models.filter((m) => {
    if (m.baseModel && byKey.has(m.baseModel) && m.baseModel !== m.key) {
      counts.set(m.baseModel, (counts.get(m.baseModel) ?? 0) + 1);
      return false;
    }
    return true;
  });
  return kept.map((m) => {
    const n = counts.get(m.key);
    return n ? { ...m, description: `${m.description} · ${n} trending derivatives` } : m;
  });
}

export async function fetchHfTrendingModels(s: RadarSettings): Promise<SourceResult> {
  const out = new Map<string, Observation>();
  const errors: string[] = [];
  const requests: Array<{ tag?: string; domainIds: string[] }> = [{ domainIds: [] }];
  const byTag = new Map<string, string[]>();
  for (const d of s.domains) for (const t of d.hfPipelineTags) byTag.set(t, [...(byTag.get(t) ?? []), d.id]);
  for (const [tag, domainIds] of byTag) requests.push({ tag, domainIds });

  for (const { tag, domainIds } of requests) {
    const url =
      `https://huggingface.co/api/models?sort=trendingScore&direction=-1&limit=${tag ? 30 : 100}` +
      (tag ? `&pipeline_tag=${encodeURIComponent(tag)}` : "");
    try {
      const resp = await fetch(url, { headers: { "User-Agent": UA } });
      if (!resp.ok) {
        errors.push(`hf-models ${tag ?? "all"}: HTTP ${resp.status}`);
        continue;
      }
      for (const m of (await resp.json()) as HfModel[]) {
        // The pipeline_tag filter is loose on the Hub side; enforce it here.
        if (tag && m.pipeline_tag !== tag) continue;
        // Zero-download repos with likes are usually like-farmed fine-tune clones.
        if ((m.downloads ?? 0) < MIN_MODEL_DOWNLOADS) continue;
        const o = modelToObservation(m, domainIds);
        const prev = out.get(o.key);
        if (prev) {
          for (const id of domainIds) if (!prev.fetchedFor.includes(id)) prev.fetchedFor.push(id);
        } else out.set(o.key, o);
      }
    } catch (err) {
      errors.push(`hf-models ${tag ?? "all"}: ${String(err)}`);
    }
  }
  return { observations: foldDerivatives([...out.values()]), errors };
}

// ---------------------------------------------------------------------------
// Lab RSS / Atom feeds
// ---------------------------------------------------------------------------

function decodeEntities(s: string): string {
  return (
    s
      .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
      .replace(/<[^>]+>/g, " ")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#0?39;|&apos;/g, "'")
      .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
      .replace(/&amp;/g, "&")
      // RSS descriptions are often entity-escaped HTML; strip the tags it decoded to.
      .replace(/<\/?[a-z][^>]*>/gi, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

function tag(block: string, name: string): string | undefined {
  const m = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i"));
  return m ? decodeEntities(m[1]!) : undefined;
}

export interface FeedItem {
  title: string;
  link: string;
  published?: string;
  summary: string;
}

/** Minimal RSS 2.0 / Atom parser — enough for title, link, date and a summary. */
export function parseFeed(xml: string): FeedItem[] {
  const blocks = xml.match(/<item[\s>][\s\S]*?<\/item>|<entry[\s>][\s\S]*?<\/entry>/gi) ?? [];
  const items: FeedItem[] = [];
  for (const b of blocks) {
    const title = tag(b, "title");
    let link = tag(b, "link");
    if (!link) link = b.match(/<link[^>]*href="([^"]+)"/i)?.[1];
    if (!title || !link) continue;
    items.push({
      title,
      link: link.trim(),
      published: tag(b, "pubDate") ?? tag(b, "published") ?? tag(b, "updated") ?? tag(b, "dc:date"),
      summary: clip(tag(b, "description") ?? tag(b, "summary") ?? tag(b, "content") ?? "", 200),
    });
  }
  return items;
}

export async function fetchLabFeeds(s: RadarSettings, now = new Date()): Promise<SourceResult> {
  const errors: string[] = [];
  const cutoff = now.getTime() - s.feedMaxAgeDays * 86_400_000;
  const results = await Promise.all(
    s.labFeeds.map(async (f: LabFeed): Promise<Observation[]> => {
      try {
        const resp = await fetch(f.url, {
          headers: { "User-Agent": UA, Accept: "application/rss+xml, application/atom+xml, */*" },
        });
        if (!resp.ok) {
          errors.push(`feed ${f.name}: HTTP ${resp.status}`);
          return [];
        }
        return parseFeed(await resp.text())
          .filter((it) => {
            const t = it.published ? Date.parse(it.published) : NaN;
            return Number.isFinite(t) && t >= cutoff;
          })
          .map((it) => ({
            key: `url:${it.link.replace(/[?#].*$/, "").replace(/\/$/, "")}`,
            kind: "post" as const,
            source: "lab-feed" as const,
            title: it.title,
            url: it.link,
            description: it.summary,
            createdAt: new Date(Date.parse(it.published!)).toISOString(),
            links: [githubKey(it.summary)].filter((k): k is string => k !== null),
            matchText: `${it.title} ${it.summary}`,
            fetchedFor: [],
            extra: f.name,
          }));
      } catch (err) {
        errors.push(`feed ${f.name}: ${String(err)}`);
        return [];
      }
    }),
  );
  return { observations: results.flat(), errors };
}
