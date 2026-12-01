/**
 * `pnpm radar` — the "first sighting" report (digests/YYYY-MM-DD/ai-radar.md).
 *
 * Runs after `pnpm start` in the daily workflow. Steps:
 *   1. Load config (radar: section of config.yml) and memory (digests/radar-state.json).
 *      On the first run, seed memory from links in past digests.
 *   2. Fetch all sources in parallel; re-measure items still being tracked.
 *   3. Baseline first-time sitemaps, record items already named in past digests,
 *      then merge observations into clusters (novelty / growth / score).
 *   4. Render zh + en Markdown deterministically; optionally prepend a sanitized
 *      LLM briefing (RADAR_LLM=on and an LLM provider configured).
 *   5. Save the reports, update radar-state.json, merge highlights into highlights.json.
 *
 * Env: GITHUB_TOKEN (optional, 3× faster search; needed to re-measure tracked repos),
 *      RADAR_LLM=on (optional), RADAR_DATE=YYYY-MM-DD (optional override, for testing).
 */

import fs from "node:fs";
import path from "node:path";
import { toCstDateStr, toUtcStr } from "../date.ts";
import type { Lang } from "../i18n.ts";
import { loadRadarSettings, matchDomains } from "./domains.ts";
import {
  fetchGithubNewRepos,
  fetchHfAuthorModels,
  fetchHfDailyPapers,
  fetchHfTrendingModels,
  fetchHn,
  fetchLabFeeds,
  fetchTracked,
  fetchWatchSitemaps,
  type SourceResult,
} from "./sources.ts";
import {
  STATE_FILE,
  applyBaselines,
  backfillFromDigests,
  buildClusters,
  emptyState,
  loadState,
  markMentionedInDigests,
  saveState,
  trackedRecords,
  updateState,
} from "./state.ts";
import { radarHighlights, renderReport, selectSections, type RadarSections } from "./render.ts";
import { buildBriefingPrompt, sanitizeBriefing } from "./briefing.ts";
import { loadAlerts } from "./alerts.ts";

const DIGESTS_DIR = "digests";

async function llmBriefing(s: RadarSections): Promise<Record<Lang, string> | null> {
  if (process.env["RADAR_LLM"] !== "on") return null;
  try {
    // Imported lazily: report.ts builds the provider at load time and needs its API key.
    const { callLlm, translateToZh } = await import("../report.ts");
    const rows = [
      ...s.multiSource,
      ...s.byDomain.flatMap((d) => [
        ...d.launches.slice(0, 2),
        ...d.fresh.slice(0, 4),
        ...d.heating.slice(0, 2),
      ]),
      ...s.global.slice(0, 5),
    ];
    if (!rows.length) return null;
    const en = sanitizeBriefing(await callLlm(buildBriefingPrompt(rows), 1024));
    return { en, zh: sanitizeBriefing(await translateToZh(en, 1024)) };
  } catch (err) {
    console.error(`  [radar] briefing skipped: ${err}`);
    return null;
  }
}

function mergeHighlights(date: string, h: Record<Lang, string[]>): void {
  const file = path.join(DIGESTS_DIR, date, "highlights.json");
  let current: Record<Lang, Record<string, string[]>> = { zh: {}, en: {} };
  try {
    if (fs.existsSync(file)) current = JSON.parse(fs.readFileSync(file, "utf-8"));
  } catch {
    /* a corrupt highlights file is rewritten below */
  }
  for (const lang of ["zh", "en"] as const) {
    current[lang] ??= {};
    if (h[lang].length) current[lang]["ai-radar"] = h[lang];
  }
  fs.writeFileSync(file, JSON.stringify(current, null, 2), "utf-8");
}

export async function runRadar(now = new Date()): Promise<void> {
  const date = process.env["RADAR_DATE"] ?? toCstDateStr(now);
  const settings = loadRadarSettings();
  console.log(
    `[radar] ${date} — domains: ${settings.domains.map((d) => d.id).join(", ")}; watching ${settings.watch.length}`,
  );

  let state = loadState();
  const firstRun = state === null;
  if (!state) {
    state = emptyState(date);
    const n = backfillFromDigests(state, DIGESTS_DIR, date);
    console.log(`[radar] first run — seeded ${n} known entities from past digests`);
  }
  const st = state;
  const isKnown = (key: string, baselineId: string) => !!st.entities[key] || !st.baselines?.[baselineId];

  const named: Record<string, Promise<SourceResult>> = {
    github: fetchGithubNewRepos(settings, now),
    papers: fetchHfDailyPapers(settings, now),
    models: fetchHfTrendingModels(settings),
    authors: fetchHfAuthorModels(settings, now),
    feeds: fetchLabFeeds(settings, now),
    sites: fetchWatchSitemaps(settings, isKnown),
    hn: fetchHn(settings, now),
  };
  const results = Object.fromEntries(
    await Promise.all(Object.entries(named).map(async ([k, p]) => [k, await p] as const)),
  ) as Record<keyof typeof named, SourceResult>;

  const observations = Object.values(results).flatMap((r) => r.observations);
  const tracked = await fetchTracked(
    trackedRecords(st, date, settings.trackDays, new Set(observations.map((o) => o.key))),
  );
  observations.push(...tracked.observations);
  const errors = [...Object.values(results).flatMap((r) => r.errors), ...tracked.errors];
  const filtered = results.github?.filtered ?? [];
  console.log(
    `[radar] observations: ${Object.entries(results)
      .map(([k, r]) => `${k} ${r.observations.length}`)
      .join(
        ", ",
      )}, tracked ${tracked.observations.length}; filtered ${filtered.length}; errors ${errors.length}`,
  );
  if (observations.length === 0) throw new Error("[radar] every source failed — not writing a report");

  const notes = applyBaselines(st, observations, date);
  notes.forEach((n) => console.log(`[radar] ${n}`));
  const mentioned = markMentionedInDigests(st, observations, DIGESTS_DIR, date);
  console.log(`[radar] ${mentioned} observations already named in past digests`);

  const clusters = buildClusters(observations, st, date, (t) => matchDomains(t, settings.domains));
  const alerts = loadAlerts();
  for (const c of clusters) {
    const hit = c.keys.map((k) => alerts.alerts[k]).find(Boolean);
    if (hit) c.alertedAt = hit.at;
  }
  const sections = selectSections(clusters, settings.domains, filtered);
  const briefing = await llmBriefing(sections);

  const digestRepo = process.env["DIGEST_REPO"];
  for (const lang of ["zh", "en"] as const) {
    const md = renderReport({
      lang,
      date,
      generatedAt: toUtcStr(now),
      sections,
      domains: settings.domains,
      errors,
      notes,
      firstRun,
      briefing: briefing?.[lang],
      footer: digestRepo ? `\n\n---\n*agents-radar · [${digestRepo}](https://github.com/${digestRepo})*` : "",
    });
    const file = path.join(DIGESTS_DIR, date, lang === "zh" ? "ai-radar.md" : "ai-radar-en.md");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, md, "utf-8");
    console.log(`[radar] saved ${file}`);
  }

  updateState(st, clusters, date);
  saveState(st);
  console.log(`[radar] state: ${Object.keys(st.entities).length} entities → ${STATE_FILE}`);

  mergeHighlights(date, { zh: radarHighlights(sections, "zh"), en: radarHighlights(sections, "en") });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runRadar().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
