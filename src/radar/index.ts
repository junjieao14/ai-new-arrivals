/**
 * `pnpm radar` — the "first sighting" report (digests/YYYY-MM-DD/ai-radar.md).
 *
 * Runs after `pnpm start` in the daily workflow. Steps:
 *   1. Load config (radar: section of config.yml) and memory (digests/radar-state.json).
 *      On the first run, seed memory from links in past digests.
 *   2. Fetch all sources in parallel (GitHub search runs sequentially inside its fetcher).
 *   3. Merge observations into clusters, compute novelty / growth / score.
 *   4. Render zh + en Markdown deterministically; optionally prepend an LLM briefing
 *      (RADAR_LLM=on and an LLM provider configured).
 *   5. Save the reports, update radar-state.json, merge highlights into highlights.json.
 *
 * Env: GITHUB_TOKEN (optional but 3× faster search), RADAR_LLM=on (optional),
 *      RADAR_DATE=YYYY-MM-DD (optional override, for testing).
 */

import fs from "node:fs";
import path from "node:path";
import { toCstDateStr, toUtcStr } from "../date.ts";
import type { Lang } from "../i18n.ts";
import { loadRadarSettings, matchDomains } from "./domains.ts";
import { fetchGithubNewRepos, fetchHfDailyPapers, fetchHfTrendingModels, fetchLabFeeds } from "./sources.ts";
import {
  STATE_FILE,
  backfillFromDigests,
  buildClusters,
  emptyState,
  loadState,
  markMentionedInDigests,
  saveState,
  updateState,
} from "./state.ts";
import { radarHighlights, renderReport, selectSections, type RadarSections } from "./render.ts";

const DIGESTS_DIR = "digests";

async function llmBriefing(s: RadarSections): Promise<Record<Lang, string> | null> {
  if (process.env["RADAR_LLM"] !== "on") return null;
  try {
    // Imported lazily: report.ts builds the provider at load time and needs its API key.
    const { callLlm, translateToZh } = await import("../report.ts");
    const rows = [
      ...s.multiSource,
      ...s.byDomain.flatMap((d) => [...d.fresh.slice(0, 4), ...d.heating.slice(0, 2)]),
      ...s.global.slice(0, 5),
    ];
    if (!rows.length) return null;
    const list = rows
      .map(
        (c) =>
          `- ${c.primary.title} [${c.sources.join("+")}] growth=${c.velocity}/day: ${c.primary.description}`,
      )
      .join("\n");
    const en = await callLlm(
      `You are an editor of a daily "what's new in AI" radar. Below are today's first-seen or fast-growing items.\n\n${list}\n\n` +
        `Write 3–5 sentences in English for a busy reader: what is genuinely new today, which items look like complete releases, ` +
        `and any pattern across items. Name items exactly as listed. Do not invent facts beyond the list. Plain prose, no headings.`,
      1024,
    );
    return { en, zh: await translateToZh(en, 1024) };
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
  console.log(`[radar] ${date} — domains: ${settings.domains.map((d) => d.id).join(", ")}`);

  let state = loadState();
  const firstRun = state === null;
  if (!state) {
    state = emptyState(date);
    const n = backfillFromDigests(state, DIGESTS_DIR, date);
    console.log(`[radar] first run — seeded ${n} known entities from past digests`);
  }

  const results = await Promise.all([
    fetchGithubNewRepos(settings, now),
    fetchHfDailyPapers(settings, now),
    fetchHfTrendingModels(settings),
    fetchLabFeeds(settings, now),
  ]);
  const observations = results.flatMap((r) => r.observations);
  const errors = results.flatMap((r) => r.errors);
  console.log(
    `[radar] observations: github ${results[0].observations.length}, papers ${results[1].observations.length}, ` +
      `models ${results[2].observations.length}, posts ${results[3].observations.length}; errors ${errors.length}`,
  );
  if (observations.length === 0) throw new Error("[radar] every source failed — not writing a report");

  const mentioned = markMentionedInDigests(state, observations, DIGESTS_DIR, date);
  console.log(`[radar] ${mentioned} observations already named in past digests`);

  const clusters = buildClusters(observations, state, date, (t) => matchDomains(t, settings.domains));
  const sections = selectSections(clusters, settings.domains);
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
      firstRun,
      briefing: briefing?.[lang],
      footer: digestRepo ? `\n\n---\n*agents-radar · [${digestRepo}](https://github.com/${digestRepo})*` : "",
    });
    const file = path.join(DIGESTS_DIR, date, lang === "zh" ? "ai-radar.md" : "ai-radar-en.md");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, md, "utf-8");
    console.log(`[radar] saved ${file}`);
  }

  updateState(state, clusters, date);
  saveState(state);
  console.log(`[radar] state: ${Object.keys(state.entities).length} entities → ${STATE_FILE}`);

  mergeHighlights(date, { zh: radarHighlights(sections, "zh"), en: radarHighlights(sections, "en") });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runRadar().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
