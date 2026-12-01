/**
 * Radar memory: which entities have been seen, when first, and their metric
 * history. Persisted to digests/radar-state.json and committed by the workflow,
 * exactly like digests/web-state.json.
 *
 * On the very first run there is no memory, so everything would look "new".
 * `backfillFromDigests` seeds the state from links in past digests so items the
 * existing reports already covered are not re-announced as first sightings.
 */

import fs from "node:fs";
import path from "node:path";
import { githubKey } from "./sources.ts";
import type { Cluster, EntityKey, EntityRecord, Observation, RadarState, SourceId } from "./types.ts";

export const STATE_FILE = path.join("digests", "radar-state.json");
export const METRIC_HISTORY_DAYS = 21;
/** Entities not seen for this long are dropped so the file stays small. */
export const PRUNE_AFTER_DAYS = 365;
/**
 * An item created longer ago than this is never announced as new, even if the
 * radar has not seen it (e.g. an old model re-entering the trending list). It
 * can still show up under "heating up" once growth is measured.
 */
export const NEW_MAX_AGE_DAYS = 45;

export function emptyState(today: string): RadarState {
  return { version: 1, updated: today, entities: {} };
}

export function loadState(file = STATE_FILE): RadarState | null {
  if (!fs.existsSync(file)) return null;
  try {
    const s = JSON.parse(fs.readFileSync(file, "utf-8")) as RadarState;
    return s && s.entities ? s : null;
  } catch {
    return null;
  }
}

/**
 * One entity per line, keys sorted. The file is committed every day; with this
 * layout a day's change is a few hundred changed lines that git delta-compresses
 * well, instead of a reshuffled multi-megabyte blob.
 */
export function serializeState(state: RadarState): string {
  const keys = Object.keys(state.entities).sort();
  const lines = keys.map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(state.entities[k])}`);
  return (
    `{\n "version": 1,\n "updated": ${JSON.stringify(state.updated)},\n` +
    ` "baselines": ${JSON.stringify(state.baselines ?? {})},\n "entities": {\n${lines.join(",\n")}\n }\n}\n`
  );
}

export function saveState(state: RadarState, file = STATE_FILE): void {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, serializeState(state), "utf-8");
}

// ---------------------------------------------------------------------------
// Watch baselines
// ---------------------------------------------------------------------------

/**
 * More new URLs than this from one sitemap in one run means the fetch changed
 * shape (a sub-sitemap that failed before now loads, a site migration), not that
 * the company published that many posts in a day. Re-baseline instead of flooding.
 */
export const MAX_NEW_PER_SITEMAP = 8;

/**
 * Record every URL of a sitemap seen for the first time (or one that suddenly
 * yields a flood) as known. Returns notes for the report's status section.
 */
export function applyBaselines(state: RadarState, obs: Observation[], today: string): string[] {
  state.baselines ??= {};
  const notes: string[] = [];
  const groups = new Map<string, Observation[]>();
  for (const o of obs) if (o.baselineId) groups.set(o.baselineId, [...(groups.get(o.baselineId) ?? []), o]);
  for (const [id, group] of groups) {
    const unseen = group.filter((o) => !state.entities[o.key]);
    const first = !state.baselines[id];
    if (!first && unseen.length <= MAX_NEW_PER_SITEMAP) continue;
    for (const o of unseen) {
      state.entities[o.key] = {
        title: o.title,
        url: o.url,
        kind: o.kind,
        firstSeen: today,
        lastSeen: today,
        sources: [o.source],
        domains: [],
        metrics: {},
        backfilled: true,
      };
    }
    state.baselines[id] = today;
    const name = group[0]?.watch ?? id;
    notes.push(
      first
        ? `${name}: first sitemap fetch, ${group.length} existing pages recorded as baseline`
        : `${name}: ${unseen.length} unseen pages at once — treated as a sitemap change and re-baselined, not reported`,
    );
  }
  return notes;
}

export function dayDiff(a: string, b: string): number {
  return Math.round((Date.parse(`${a}T00:00:00Z`) - Date.parse(`${b}T00:00:00Z`)) / 86_400_000);
}

// ---------------------------------------------------------------------------
// Backfill from past digests
// ---------------------------------------------------------------------------

/** Canonical keys for every GitHub / HF model / arXiv link in a markdown document. */
export function extractKeys(md: string): EntityKey[] {
  const keys = new Set<EntityKey>();
  for (const m of md.matchAll(/https?:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+/g)) {
    const k = githubKey(m[0]);
    if (k) keys.add(k);
  }
  for (const m of md.matchAll(
    /huggingface\.co\/(?!papers\/|datasets\/|spaces\/|blog\/)([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)/g,
  )) {
    keys.add(`hf:${m[1]!.toLowerCase()}`);
  }
  for (const m of md.matchAll(/(?:arxiv\.org\/(?:abs|pdf)\/|huggingface\.co\/papers\/)(\d{4}\.\d{4,5})/g)) {
    keys.add(`arxiv:${m[1]}`);
  }
  return [...keys];
}

export function backfillFromDigests(state: RadarState, digestsDir: string, beforeDate: string): number {
  if (!fs.existsSync(digestsDir)) return 0;
  const dates = fs
    .readdirSync(digestsDir)
    .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && d < beforeDate)
    .sort();
  let added = 0;
  for (const date of dates) {
    const dir = path.join(digestsDir, date);
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith(".md")) continue;
      for (const key of extractKeys(fs.readFileSync(path.join(dir, f), "utf-8"))) {
        if (state.entities[key]) continue;
        state.entities[key] = {
          title: key.replace(/^\w+:/, ""),
          url: "",
          kind: key.startsWith("gh:") ? "repo" : key.startsWith("hf:") ? "model" : "paper",
          firstSeen: date,
          lastSeen: date,
          sources: [],
          domains: [],
          metrics: {},
          backfilled: true,
        };
        added++;
      }
    }
  }
  return added;
}

// ---------------------------------------------------------------------------
// Name mentions in past digests
//
// The HN, web and infra reports often name a model or project without linking
// it ("Kimi-K3.1 tops the HN front page"). URL backfill misses those, and the
// radar would announce something readers already saw days ago. So before
// clustering, every observation not yet in memory is searched for by name in
// recent digests; a hit records it as known since the earliest mention.
// ---------------------------------------------------------------------------

/** Generic suffixes that don't make a model a different thing (Foo-7B-Instruct-GGUF ≈ Foo). */
const GENERIC_SUFFIX =
  /^(gguf|ggml|awq|gptq|mlx|fp8|fp16|bf16|int4|int8|\d+(\.\d+)?b|a\d+b|instruct|chat|base|hf|it|preview)$/i;

/** Names this observation is likely to be mentioned by in prose. Empty when no name is distinctive enough. */
export function mentionNames(o: Observation): string[] {
  let name = "";
  if (o.kind === "repo" || o.kind === "model") {
    const tokens = o.title.split("/").pop()!.split(/[-_]/);
    while (tokens.length > 1 && GENERIC_SUFFIX.test(tokens[tokens.length - 1]!)) tokens.pop();
    name = tokens.join("-");
  } else if (o.kind === "paper") {
    const short = o.title.split(":")[0]!.trim();
    if (short.length <= 40 && short !== o.title) name = short;
  }
  // A short all-lowercase word ("agents") would match unrelated prose; longer ones ("firecrawl") are distinctive enough.
  if (name.length < 5 || (!/[A-Z0-9-]/.test(name.slice(1)) && name.length < 8)) return [];
  return [name];
}

/** Regex tolerant of `-`, `_` and space between tokens, bounded so "Foo" does not match "Foobar". */
export function mentionPattern(name: string): RegExp {
  const body = name
    .split(/[-_\s]+/)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("[-_ ]?");
  return new RegExp(`(?<![A-Za-z0-9])${body}(?![A-Za-z0-9])`, "i");
}

export const MENTION_LOOKBACK_DAYS = 180;

/**
 * Record observations that past digests (before `today`) mention by name.
 * Returns how many were found. Only digests within MENTION_LOOKBACK_DAYS are read.
 */
export function markMentionedInDigests(
  state: RadarState,
  obs: Observation[],
  digestsDir: string,
  today: string,
): number {
  const pending = new Map<EntityKey, { o: Observation; re: RegExp; needle: string }>();
  for (const o of obs) {
    if (state.entities[o.key]) continue;
    const [name] = mentionNames(o);
    if (name)
      pending.set(o.key, {
        o,
        re: mentionPattern(name),
        needle: name
          .split(/[-_\s]+/)
          .sort((a, b) => b.length - a.length)[0]!
          .toLowerCase(),
      });
  }
  if (!pending.size || !fs.existsSync(digestsDir)) return 0;

  const dates = fs
    .readdirSync(digestsDir)
    .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && d < today && dayDiff(today, d) <= MENTION_LOOKBACK_DAYS)
    .sort();
  let found = 0;
  for (const date of dates) {
    if (!pending.size) break;
    const dir = path.join(digestsDir, date);
    // zh and en files carry the same names; skip ai-radar so the radar never quotes itself.
    const text = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".md") && !f.endsWith("-en.md") && !f.startsWith("ai-radar"))
      .map((f) => fs.readFileSync(path.join(dir, f), "utf-8"))
      .join("\n");
    const lower = text.toLowerCase();
    for (const [key, { o, re, needle }] of pending) {
      if (!lower.includes(needle) || !re.test(text)) continue;
      state.entities[key] = {
        title: o.title,
        url: o.url,
        kind: o.kind,
        firstSeen: date,
        lastSeen: date,
        sources: [],
        domains: [],
        metrics: {},
        backfilled: true,
      };
      pending.delete(key);
      found++;
    }
  }
  return found;
}

// ---------------------------------------------------------------------------
// Clustering, velocity, scoring
// ---------------------------------------------------------------------------

/** Union-find over observation keys and their links. */
function clusterKeys(obs: Observation[]): Map<EntityKey, EntityKey> {
  const parent = new Map<EntityKey, EntityKey>();
  const find = (k: EntityKey): EntityKey => {
    let p = parent.get(k) ?? k;
    if (p !== k) {
      p = find(p);
      parent.set(k, p);
    }
    return p;
  };
  const union = (a: EntityKey, b: EntityKey) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent.set(rb, ra);
  };
  const present = new Set(obs.map((o) => o.key));
  for (const o of obs) {
    parent.set(o.key, find(o.key));
    // Only merge with linked entities that were actually observed today.
    for (const l of o.links) if (present.has(l)) union(o.key, l);
  }
  return new Map([...present].map((k) => [k, find(k)]));
}

/** Higher = better representative row: papers explain, repos are actionable, then models, then posts. */
const KIND_RANK: Record<Observation["kind"], number> = { paper: 3, repo: 2, model: 1, post: 0 };

export function velocityOf(
  o: Observation,
  rec: EntityRecord | undefined,
  today: string,
): { velocity: number; measured: boolean } {
  if (o.metric == null) return { velocity: 0, measured: false };
  // Measured: compare with the most recent earlier snapshot.
  const prevDates = Object.keys(rec?.metrics ?? {})
    .filter((d) => d < today)
    .sort();
  const prevDate = prevDates[prevDates.length - 1];
  if (prevDate && rec) {
    const days = Math.max(1, dayDiff(today, prevDate));
    return { velocity: Math.max(0, (o.metric - rec.metrics[prevDate]!) / days), measured: true };
  }
  // Paper upvotes accrue within ~a day of posting; treat them as a daily rate.
  if (o.kind === "paper") return { velocity: o.metric, measured: false };
  // Estimated: average growth since creation.
  if (o.createdAt) {
    const ageDays = Math.max(1, (Date.parse(`${today}T00:00:00Z`) - Date.parse(o.createdAt)) / 86_400_000);
    return { velocity: o.metric / ageDays, measured: false };
  }
  return { velocity: 0, measured: false };
}

export function scoreCluster(c: Omit<Cluster, "score">): number {
  const distinctSources = new Set(c.sources).size;
  const kindBonus = new Set(c.members.map((m) => m.kind)).size > 1 ? 4 : 0;
  return (
    Math.round(
      (10 * Math.log10(1 + c.velocity) + 6 * (distinctSources - 1) + kindBonus + (c.isNew ? 3 : 0)) * 10,
    ) / 10
  );
}

/**
 * Merge today's observations into clusters, classify domains, compute
 * novelty/velocity/score. Reads state but does not modify it.
 */
export function buildClusters(
  obs: Observation[],
  state: RadarState,
  today: string,
  classify: (text: string) => string[],
): Cluster[] {
  const rootOf = clusterKeys(obs);
  const groups = new Map<EntityKey, Observation[]>();
  for (const o of obs) {
    const r = rootOf.get(o.key)!;
    groups.set(r, [...(groups.get(r) ?? []), o]);
  }

  const clusters: Cluster[] = [];
  for (const members of groups.values()) {
    // Deduplicate identical keys (the same repo from two queries is already merged upstream).
    // The same key can arrive from several sources (a repo found by search and
    // discussed on HN). Keep the most informative observation per key — HN titles
    // are editorialized and carry no metric — but remember every source.
    const byKey = new Map<EntityKey, Observation>();
    for (const m of members) {
      const prev = byKey.get(m.key);
      if (!prev || (prev.source === "hn" && m.source !== "hn")) byKey.set(m.key, m);
    }
    const uniq = [...byKey.values()];
    const primary = [...uniq].sort(
      (a, b) => KIND_RANK[b.kind] - KIND_RANK[a.kind] || (b.metric ?? 0) - (a.metric ?? 0),
    )[0]!;
    const known = uniq
      .map((m) => state.entities[m.key])
      .filter((r): r is EntityRecord => !!r && (r.firstSeen < today || !!r.backfilled));
    const firstSeen = known.length ? known.map((r) => r.firstSeen).sort()[0]! : today;

    // Velocity: take the fastest-growing member (a repo usually moves faster than its paper's upvotes).
    let velocity = 0;
    let velocityMeasured = false;
    let velocityKind: Observation["kind"] | undefined;
    for (const m of uniq) {
      const v = velocityOf(m, state.entities[m.key], today);
      if (v.velocity > velocity) {
        velocity = v.velocity;
        velocityMeasured = v.measured;
        velocityKind = m.kind;
      }
    }
    const created = primary.createdAt ? Date.parse(primary.createdAt) : NaN;
    const tooOld =
      Number.isFinite(created) &&
      (Date.parse(`${today}T00:00:00Z`) - created) / 86_400_000 > NEW_MAX_AGE_DAYS;

    const domains = new Set<string>();
    for (const m of members) {
      m.fetchedFor.forEach((d) => domains.add(d));
      classify(m.matchText).forEach((d) => domains.add(d));
    }
    // A focused company's page ("Atlas Realtime" on worldlabs.ai) may not contain
    // any keyword; fall back to the watch entry's domains.
    if (!domains.size) for (const m of members) m.defaultDomains?.forEach((d) => domains.add(d));

    const partial = {
      keys: uniq.map((m) => m.key),
      primary,
      members: uniq,
      hnUrl: members.find((m) => m.hnUrl)?.hnUrl,
      watch: members.find((m) => m.watch)?.watch,
      sources: [...new Set(members.map((m) => m.source))] as SourceId[],
      domains: [...domains],
      isNew: known.length === 0 && !tooOld,
      firstSeen,
      velocity: Math.round(velocity * 10) / 10,
      velocityMeasured,
      velocityKind,
    };
    clusters.push({ ...partial, score: scoreCluster(partial) });
  }
  return clusters.sort((a, b) => b.score - a.score);
}

/** Record today's observations in state (firstSeen/lastSeen/metrics), then prune. */
export function updateState(state: RadarState, clusters: Cluster[], today: string): void {
  for (const c of clusters) {
    for (const o of c.members) {
      const rec: EntityRecord = state.entities[o.key] ?? {
        title: o.title,
        url: o.url,
        kind: o.kind,
        firstSeen: today,
        lastSeen: today,
        sources: [],
        domains: [],
        metrics: {},
      };
      rec.title = o.title;
      rec.url = o.url;
      rec.kind = o.kind;
      rec.lastSeen = today;
      if (o.createdAt) rec.createdAt = o.createdAt;
      // Only items the radar itself reported are re-measured later; keep what is needed to render them.
      if (!rec.backfilled && o.description) rec.description = o.description;
      if (!rec.backfilled && o.extra) rec.extra = o.extra;
      if (!rec.sources.includes(o.source)) rec.sources.push(o.source);
      for (const d of c.domains) if (!rec.domains.includes(d)) rec.domains.push(d);
      if (o.metric != null) {
        rec.metrics[today] = o.metric;
        const dates = Object.keys(rec.metrics).sort();
        for (const d of dates.slice(0, Math.max(0, dates.length - METRIC_HISTORY_DAYS)))
          delete rec.metrics[d];
      }
      state.entities[o.key] = rec;
    }
  }
  for (const [k, rec] of Object.entries(state.entities)) {
    if (dayDiff(today, rec.lastSeen) > PRUNE_AFTER_DAYS) delete state.entities[k];
  }
  state.updated = today;
}

// ---------------------------------------------------------------------------
// Follow-up tracking
//
// Search only returns repos created in the last 14 days and papers from the last
// 2 days, so without this an item's growth could never be measured after it left
// the window — "heating up" would be limited to whatever search happens to return.
// ---------------------------------------------------------------------------

/** Repos/models the radar first reported within `trackDays` and did not observe today. */
export function trackedRecords(
  state: RadarState,
  today: string,
  trackDays: number,
  observedToday: Set<EntityKey>,
): Array<{ key: EntityKey; rec: EntityRecord }> {
  return Object.entries(state.entities)
    .filter(
      ([k, r]) =>
        !r.backfilled &&
        (r.kind === "repo" || r.kind === "model") &&
        !observedToday.has(k) &&
        dayDiff(today, r.firstSeen) <= trackDays &&
        dayDiff(today, r.firstSeen) > 0,
    )
    .map(([key, rec]) => ({ key, rec }));
}
