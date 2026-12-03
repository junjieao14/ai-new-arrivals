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
import type { DomainConfig, EntityRecord, LabFeed, Observation, RadarSettings } from "./types.ts";

export interface SourceResult {
  observations: Observation[];
  errors: string[];
  /** Items deliberately dropped (e.g. suspected star farming), shown in the report for transparency. */
  filtered?: Array<{ title: string; url: string; reason: string }>;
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
  forks_count?: number;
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

/**
 * Star-farmed lure repos (fake "SDKs" whose README says to run a PowerShell
 * one-liner, kept fresh by an hourly self-commit workflow) collect a few hundred
 * bought stars and no forks. Real projects that people actually try get forked.
 * Verified on 2026-12-01: both lure repos in that day's report had 0 forks with
 * 165+ stars, while every legitimate new repo of similar size had forks.
 */
/**
 * "Download free / portable setup" repos named after real apps (often with an -x64 suffix) are
 * lures for malware installers; seen 2026-12-02 for Claude Code, Pro Tools, F5-TTS and an emulator.
 */
export function lureReason(name: string, description: string | null | undefined): string | null {
  const text = `${name} ${description ?? ""}`;
  if (
    /(download free|free download|portable setup|pro portable|crack(ed)?\b|keygen|activation key)/i.test(text)
  )
    return "download lure";
  if (/-x64$/i.test(name.split("/").pop() ?? "") && /\b(download|setup|portable|windows)\b/i.test(text))
    return "download lure";
  if (/windows x64 portable|x64 portable/i.test(text)) return "download lure";
  // SEO-stuffed descriptions repeat the product name: "Codex Executor Luau, Codex Executor Luau Windows, Codex Executor Luau"
  const parts = (description ?? "")
    .split(/[,，]/)
    .map((p) => p.trim().toLowerCase())
    .filter(Boolean);
  if (parts.length >= 3 && new Set(parts).size < parts.length) return "keyword-stuffed listing";
  return null;
}

export function spamReason(stars: number, forks: number | undefined): string | null {
  if (forks == null) return null;
  if (stars >= 50 && forks === 0) return `${stars}★ / 0 forks`;
  if (stars >= 150 && forks / stars < 0.01) return `${stars}★ / ${forks} forks`;
  return null;
}

interface GithubJob {
  q: string;
  sort: "stars" | "updated";
  perPage: number;
  domainId?: string;
  /** Watched-org query: no star threshold, no spam filter (brand-new repos have no forks yet). */
  orgWatch?: boolean;
}

export function buildGithubJobs(s: RadarSettings, since: string, orgsOnly = false): GithubJob[] {
  const jobs: GithubJob[] = orgsOnly
    ? []
    : s.domains.flatMap((d) =>
        buildGithubQueries(d, since, s.githubMinStars).map((q) => ({
          q,
          sort: "stars" as const,
          perPage: 30,
          domainId: d.id,
        })),
      );
  // Domain-agnostic: ~30% of hot new repos carry no topics at all (2026-12-01 sample:
  // 30 of 100), e.g. open-embodied/deephand (456★) — only a keyword pass over
  // the top new repos finds them. Also feeds the "outside your domains" section.
  if (!orgsOnly)
    jobs.push({
      q: `created:>${since} stars:>=${Math.max(50, s.githubMinStars)}`,
      sort: "stars",
      perPage: 100,
    });
  const orgs = [...new Set(s.watch.flatMap((w) => w.githubOrgs))];
  // `user:` matches orgs too, and several qualifiers are OR-ed; the q limit is 256 chars.
  for (let i = 0, chunk: string[] = []; i <= orgs.length; i++) {
    const next = orgs[i];
    const q = (c: string[]) => `${c.map((o) => `user:${o}`).join(" ")} created:>${since}`;
    if (next && q([...chunk, next]).length <= 250) {
      chunk.push(next);
      continue;
    }
    if (chunk.length) jobs.push({ q: q(chunk), sort: "updated", perPage: 50, orgWatch: true });
    chunk = next ? [next] : [];
  }
  return jobs;
}

export async function fetchGithubNewRepos(
  s: RadarSettings,
  now = new Date(),
  orgsOnly = false,
): Promise<SourceResult> {
  const out = new Map<string, Observation>();
  const errors: string[] = [];
  const filtered: NonNullable<SourceResult["filtered"]> = [];
  let token = process.env["GITHUB_TOKEN"];
  const since = daysAgoIso(s.githubWindowDays, now);
  const watchByOrg = new Map(s.watch.flatMap((w) => w.githubOrgs.map((o) => [o.toLowerCase(), w] as const)));

  // The search API allows 30 req/min authenticated, 10 unauthenticated.
  for (const [i, job] of buildGithubJobs(s, since, orgsOnly).entries()) {
    if (i > 0) await sleep(token ? 2_200 : 6_500);
    const url =
      `https://api.github.com/search/repositories?q=${encodeURIComponent(job.q)}` +
      `&sort=${job.sort}&order=desc&per_page=${job.perPage}`;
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
        errors.push(`github "${job.q}": HTTP ${resp.status}`);
        continue;
      }
      const body = (await resp.json()) as { items?: GhSearchItem[] };
      for (const it of body.items ?? []) {
        const key = githubKey(it.html_url)!;
        const prev = out.get(key);
        if (prev) {
          if (job.domainId && !prev.fetchedFor.includes(job.domainId)) prev.fetchedFor.push(job.domainId);
          continue;
        }
        if (!job.orgWatch) {
          const reason =
            lureReason(it.full_name, it.description) ?? spamReason(it.stargazers_count, it.forks_count);
          if (reason) {
            if (!filtered.some((f) => f.url === it.html_url))
              filtered.push({ title: it.full_name, url: it.html_url, reason });
            continue;
          }
        }
        const topics = it.topics ?? [];
        const w = watchByOrg.get(it.full_name.split("/")[0]!.toLowerCase());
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
          fetchedFor: job.domainId ? [job.domainId] : [],
          extra: it.language ?? undefined,
          ...(w ? { watch: w.name, defaultDomains: w.domains } : {}),
        });
      }
    } catch (err) {
      errors.push(`github "${job.q}": ${String(err)}`);
    }
  }
  // A repo can be filtered by one query and kept by none — but never both kept and listed as filtered.
  return {
    observations: [...out.values()],
    errors,
    filtered: filtered.filter((f) => !out.has(githubKey(f.url)!)),
  };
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
        const items = parseFeed(await resp.text());
        if (!items.length) errors.push(`feed ${f.name}: 0 items parsed (blocked, empty or format changed)`);
        return items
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

// ---------------------------------------------------------------------------
// Watched Hugging Face authors: new uploads before they trend
//
// A big lab's model has ~0 likes on day one, so the trending list only shows it
// days later (2026-11-27: tencent/Hy-Embodied-Apexio-1.0, 0 likes, absent from
// trending). Listing the author's newest uploads closes that gap.
// ---------------------------------------------------------------------------

/** Quantizations/conversions of an existing model are not launches. */
const DERIVATIVE_NAME = /(gguf|ggml|awq|gptq|mlx|fp8|int4|int8|bnb|exl2|onnx|-\d+bit)$/i;

export async function fetchHfAuthorModels(s: RadarSettings, now = new Date()): Promise<SourceResult> {
  const out: Observation[] = [];
  const errors: string[] = [];
  const cutoff = now.getTime() - s.githubWindowDays * 86_400_000;
  for (const w of s.watch) {
    for (const author of w.hfAuthors) {
      try {
        const resp = await fetch(
          `https://huggingface.co/api/models?author=${encodeURIComponent(author)}&sort=createdAt&direction=-1&limit=20`,
          { headers: { "User-Agent": UA } },
        );
        if (!resp.ok) {
          errors.push(`hf-author ${author}: HTTP ${resp.status}`);
          continue;
        }
        for (const m of (await resp.json()) as HfModel[]) {
          if (!m.createdAt || Date.parse(m.createdAt) < cutoff) continue;
          if (DERIVATIVE_NAME.test(m.id) || (m.tags ?? []).some((t) => t.startsWith("base_model:"))) continue;
          out.push({ ...modelToObservation(m), watch: w.name, defaultDomains: w.domains });
        }
      } catch (err) {
        errors.push(`hf-author ${author}: ${String(err)}`);
      }
    }
  }
  return { observations: out, errors };
}

// ---------------------------------------------------------------------------
// Watched sitemaps: closed-source launches
//
// World Labs announced Atlas (2026-09-01) and Frameboy (2026-11-05) with no repo,
// weights or RSS; both were new URLs in worldlabs.ai/sitemap.xml
// (/blog/atlas, /blog/atlas-realtime). Its <lastmod> is the site build time for
// every URL, so "a URL we have not seen before" is the only reliable signal.
// ---------------------------------------------------------------------------

/** Paths that are never launches, and locale copies (/es/, /ja/, /zh-cn/ …). */
const JUNK_PATH =
  /^\/(?:[a-z]{2}(?:-[a-z]{2,4})?\/|legal|privacy|terms|careers|jobs|cookie|security|press-kit|brand|contact|login|signup|pricing)/i;

export function sitemapUrls(xml: string): { urls: string[]; children: string[] } {
  const locs = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => decodeEntities(m[1]!));
  return /<sitemapindex[\s>]/i.test(xml) ? { urls: [], children: locs } : { urls: locs, children: [] };
}

export function isLaunchPath(url: string, prefixes: string[]): boolean {
  let p: string;
  try {
    p = new URL(url).pathname;
  } catch {
    return false;
  }
  if (p === "/" || JUNK_PATH.test(p)) return false;
  if (!prefixes.length) return true;
  // The index page itself (/blog/) is not a post.
  return prefixes.some((pre) => p.startsWith(pre) && p.replace(/\/$/, "") !== pre.replace(/\/$/, ""));
}

export function titleFromSlug(url: string): string {
  const slug = new URL(url).pathname.replace(/\/$/, "").split("/").pop() ?? url;
  return decodeURIComponent(slug)
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function siteKey(url: string): string {
  return `url:${url
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/[?#].*$/, "")
    .replace(/\/$/, "")}`;
}

async function getText(url: string): Promise<string> {
  const resp = await fetch(url, { headers: { "User-Agent": UA }, redirect: "follow" });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  return resp.text();
}

/** Page title for a newly discovered URL (og:title, then <title>), falling back to the slug. */
export async function pageTitle(url: string): Promise<{ title: string; description: string }> {
  try {
    const html = (await getText(url)).slice(0, 200_000);
    const meta = (name: string) =>
      html.match(new RegExp(`<meta[^>]+(?:property|name)="${name}"[^>]+content="([^"]*)"`, "i"))?.[1];
    const title = meta("og:title") ?? html.match(/<title[^>]*>([^<]*)/i)?.[1];
    return {
      // Strip a trailing " | Site" / " — Site" / " - Site" (spaces required: "Real-time" must survive).
      title: decodeEntities(title ?? "").replace(/\s+[|–—-]\s+[^|–—]+$/, "") || titleFromSlug(url),
      description: clip(decodeEntities(meta("og:description") ?? meta("description") ?? ""), 200),
    };
  } catch {
    return { title: titleFromSlug(url), description: "" };
  }
}

/**
 * All launch-like URLs currently in each watched sitemap. Novelty is decided
 * later against memory; `isKnown` lets us fetch page titles only for new URLs.
 */
export async function fetchWatchSitemaps(
  s: RadarSettings,
  /** Whether a URL is already known, or its sitemap has not been baselined yet (no title fetch needed). */
  isKnown: (key: string, baselineId: string) => boolean,
  maxTitleFetches = 15,
): Promise<SourceResult> {
  const out: Observation[] = [];
  const errors: string[] = [];
  let titleFetches = 0;
  for (const w of s.watch) {
    if (!w.sitemap) continue;
    try {
      const parsed = sitemapUrls(await getText(w.sitemap));
      let urls = parsed.urls;
      const children = parsed.children;
      // One level of sitemap index is enough for every site checked; skip obvious non-content children.
      for (const c of children
        .filter((c) => !/(image|video|product|tag|author|categor)/i.test(c))
        .slice(0, 8)) {
        urls = urls.concat(sitemapUrls(await getText(c)).urls);
      }
      const launchUrls = new Set(urls.filter((u) => isLaunchPath(u, w.sitemapPrefixes)));
      // A blocked fetch (e.g. Wayve answers 202 with an empty body to bots) or a
      // site redesign looks exactly like "no new posts" unless it is reported.
      if (!launchUrls.size) {
        errors.push(`sitemap ${w.name}: 0 pages found (blocked, empty or layout changed)`);
        continue;
      }
      for (const url of launchUrls) {
        const key = siteKey(url);
        let title = titleFromSlug(url);
        let description = "";
        if (!isKnown(key, `sitemap:${w.sitemap}`) && titleFetches < maxTitleFetches) {
          titleFetches++;
          ({ title, description } = await pageTitle(url));
        }
        out.push({
          key,
          kind: "post",
          source: "site",
          title,
          url,
          description,
          links: [],
          matchText: `${title} ${description} ${url}`,
          fetchedFor: [],
          extra: w.name,
          watch: w.name,
          defaultDomains: w.domains,
          // Tag the observation with its sitemap so first-time sources can be baselined.
          baselineId: `sitemap:${w.sitemap}`,
        });
      }
    } catch (err) {
      errors.push(`sitemap ${w.name}: ${String(err)}`);
    }
  }
  return { observations: out, errors };
}

// ---------------------------------------------------------------------------
// Hacker News: launches discussed before anything else picks them up
//
// The original HN report keeps the top 30 AI stories by points. Frameboy's HN
// post (2026-11-05) had 2 points and linked to x.com/theworldlabs — invisible by
// score, but an Algolia query for the X handle matches the story URL.
// ---------------------------------------------------------------------------

interface HnHit {
  objectID: string;
  title?: string;
  url?: string | null;
  points?: number;
  created_at?: string;
  num_comments?: number;
}

/**
 * Algolia's relevance search is fuzzy: "World Labs" matched any story containing
 * "world" or "labs" (a nuclear-plant article, Show HN puzzles) on 2026-12-01. A
 * watch hit must contain the query as a phrase in its title or URL; spaces in the
 * query may appear as nothing, "-", "_" or "." (theworldlabs, world-labs).
 */
export function mentionsPhrase(text: string, query: string): boolean {
  const body = query
    .trim()
    .split(/\s+/)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("[\\s._-]?");
  return new RegExp(`(?<![a-z0-9])${body}(?![a-z0-9])`, "i").test(text);
}

/** Map a story URL to the entity it is about, so HN merges with GitHub/HF/paper rows. */
export function keyForUrl(url: string): { key: string; kind: Observation["kind"] } {
  const gh = githubKey(url);
  if (gh && /github\.com\/[^/]+\/[^/]+\/?(?:$|[?#]|tree\/|blob\/)/i.test(url))
    return { key: gh, kind: "repo" };
  const arx = url.match(/(?:arxiv\.org\/(?:abs|pdf)\/|huggingface\.co\/papers\/)(\d{4}\.\d{4,5})/);
  if (arx) return { key: `arxiv:${arx[1]}`, kind: "paper" };
  const hf = url.match(
    /huggingface\.co\/(?!papers\/|datasets\/|spaces\/|blog\/)([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)/,
  );
  if (hf) return { key: `hf:${hf[1]!.toLowerCase()}`, kind: "model" };
  return { key: siteKey(url), kind: "post" };
}

export async function fetchHn(s: RadarSettings, now = new Date(), hours = 48): Promise<SourceResult> {
  const out = new Map<string, Observation>();
  const errors: string[] = [];
  const since = Math.floor(now.getTime() / 1000) - hours * 3600;
  const jobs: Array<{ q: string; watch?: (typeof s.watch)[number]; domainId?: string }> = [
    ...s.watch.flatMap((w) => w.hnQueries.map((q) => ({ q, watch: w }))),
    // Each domain's first two literal keywords (regex keywords cannot be sent to Algolia).
    ...s.domains.flatMap((d) =>
      d.keywords
        .filter((k) => !k.startsWith("/"))
        .slice(0, 2)
        .map((q) => ({ q, domainId: d.id })),
    ),
  ];
  await Promise.all(
    jobs.map(async (job) => {
      const url =
        `https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(`"${job.q}"`)}` +
        `&advancedSyntax=true&typoTolerance=false&tags=story&hitsPerPage=30` +
        `&numericFilters=${encodeURIComponent(`created_at_i>${since}`)}`;
      try {
        const resp = await fetch(url, { headers: { "User-Agent": UA } });
        if (!resp.ok) {
          errors.push(`hn "${job.q}": HTTP ${resp.status}`);
          return;
        }
        for (const h of ((await resp.json()) as { hits?: HnHit[] }).hits ?? []) {
          if (!h.title) continue;
          if (!mentionsPhrase(`${h.title} ${h.url ?? ""}`, job.q)) continue;
          const points = h.points ?? 0;
          // Watch hits are kept at any score: a 2-point post about a watched company is still a launch signal.
          if (!job.watch && points < s.hnMinPoints) continue;
          const target = h.url || `https://news.ycombinator.com/item?id=${h.objectID}`;
          const { key, kind } = keyForUrl(target);
          const prev = out.get(key);
          if (prev) {
            if (job.domainId && !prev.fetchedFor.includes(job.domainId)) prev.fetchedFor.push(job.domainId);
            continue;
          }
          out.set(key, {
            key,
            kind,
            source: "hn",
            title: h.title,
            url: target,
            description: `HN: ${points} points · ${h.num_comments ?? 0} comments`,
            // HN points are not comparable with stars/likes; keep them out of velocity.
            createdAt: h.created_at,
            links: [],
            matchText: `${h.title} ${target}`,
            // A domain-keyword hit is only a candidate; the keyword classifier decides.
            fetchedFor: [],
            extra: `HN ${points}`,
            hnUrl: `https://news.ycombinator.com/item?id=${h.objectID}`,
            hnPoints: points,
            ...(job.watch ? { watch: job.watch.name, defaultDomains: job.watch.domains } : {}),
          });
        }
      } catch (err) {
        errors.push(`hn "${job.q}": ${String(err)}`);
      }
    }),
  );
  return { observations: [...out.values()], errors };
}

// ---------------------------------------------------------------------------
// Re-measuring tracked items
// ---------------------------------------------------------------------------

export interface TrackedItem {
  key: string;
  rec: EntityRecord;
}

function trackedObservation(t: TrackedItem, metric: number): Observation {
  return {
    key: t.key,
    kind: t.rec.kind,
    source: t.rec.kind === "repo" ? "github" : "hf-models",
    title: t.rec.title,
    url: t.rec.url,
    description: t.rec.description ?? "",
    metric,
    createdAt: t.rec.createdAt,
    links: [],
    // Classified when first seen; reuse that rather than re-deriving from a stored summary.
    matchText: "",
    fetchedFor: [...t.rec.domains],
    extra: t.rec.extra,
  };
}

/** Current stars (GraphQL, 100 repos per call; needs a token) and likes (HF, one call per model, capped). */
export async function fetchTracked(items: TrackedItem[], maxModels = 40): Promise<SourceResult> {
  const out: Observation[] = [];
  const errors: string[] = [];
  const repos = items.filter((t) => t.key.startsWith("gh:"));
  const models = items.filter((t) => t.key.startsWith("hf:")).slice(0, maxModels);
  const token = process.env["GITHUB_TOKEN"];
  if (repos.length && !token)
    errors.push(`tracking: ${repos.length} repos not re-measured (GraphQL needs GITHUB_TOKEN)`);
  for (let i = 0; token && i < repos.length; i += 100) {
    const batch = repos.slice(i, i + 100);
    const fields = batch
      .map((t, j) => {
        const [owner, name] = t.key.slice(3).split("/");
        return `r${j}: repository(owner: ${JSON.stringify(owner)}, name: ${JSON.stringify(name)}) { stargazerCount }`;
      })
      .join("\n");
    try {
      const resp = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "User-Agent": UA },
        body: JSON.stringify({ query: `query {\n${fields}\n}` }),
      });
      if (!resp.ok) {
        errors.push(`tracking github: HTTP ${resp.status}`);
        continue;
      }
      const data =
        ((await resp.json()) as { data?: Record<string, { stargazerCount: number } | null> }).data ?? {};
      batch.forEach((t, j) => {
        const r = data[`r${j}`];
        if (r) out.push(trackedObservation(t, r.stargazerCount));
      });
    } catch (err) {
      errors.push(`tracking github: ${String(err)}`);
    }
  }
  await Promise.all(
    models.map(async (t) => {
      try {
        const resp = await fetch(
          `https://huggingface.co/api/models/${t.rec.url.replace(/^https:\/\/huggingface\.co\//, "") || t.key.slice(3)}`,
          { headers: { "User-Agent": UA } },
        );
        if (resp.ok) out.push(trackedObservation(t, ((await resp.json()) as HfModel).likes ?? 0));
      } catch {
        /* a model that cannot be re-measured today is simply not shown under "heating up" */
      }
    }),
  );
  return { observations: out, errors };
}
