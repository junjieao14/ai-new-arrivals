/**
 * `pnpm radar:alert` — hourly first-sighting alerts.
 *
 * The daily report is up to 24h late by construction. This mode runs every hour
 * on the cheap, launch-shaped sources only — watched sitemaps, watched GitHub
 * orgs and Hugging Face authors, Hacker News — and pushes anything new in a focus
 * domain (or from a watched company) to Telegram right away.
 *
 * It never writes radar-state.json (the daily run owns novelty and baselines); it
 * keeps its own digests/radar-alerts.json so nothing is pushed twice, and the
 * daily report marks already-pushed rows with ⏰.
 */

import fs from "node:fs";
import path from "node:path";
import { toCstDateStr } from "../date.ts";
import { loadRadarSettings, matchDomains } from "./domains.ts";
import { fetchGithubNewRepos, fetchHfAuthorModels, fetchHn, fetchWatchSitemaps } from "./sources.ts";
import { MAX_NEW_PER_SITEMAP, buildClusters, loadState } from "./state.ts";
import type { Cluster, Observation, RadarState } from "./types.ts";

export const ALERTS_FILE = path.join("digests", "radar-alerts.json");
export const ALERT_RETENTION_DAYS = 14;
/** HN threads that are not about a watched company must clear this bar to interrupt someone. */
export const ALERT_HN_MIN_POINTS = 20;

export interface AlertRecord {
  title: string;
  url: string;
  /** ISO time the alert was sent (or would have been, without a Telegram token). */
  at: string;
  domains: string[];
  watch?: string;
}

export interface AlertsFile {
  alerts: Record<string, AlertRecord>;
}

export function loadAlerts(file = ALERTS_FILE): AlertsFile {
  try {
    const a = JSON.parse(fs.readFileSync(file, "utf-8")) as AlertsFile;
    return a?.alerts ? a : { alerts: {} };
  } catch {
    return { alerts: {} };
  }
}

export function saveAlerts(a: AlertsFile, now: Date, file = ALERTS_FILE): void {
  const cutoff = now.getTime() - ALERT_RETENTION_DAYS * 86_400_000;
  for (const [k, r] of Object.entries(a.alerts)) if (Date.parse(r.at) < cutoff) delete a.alerts[k];
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(a, null, 1) + "\n", "utf-8");
}

/**
 * Drop observations from sitemaps the daily run has not baselined yet, and from
 * sitemaps that suddenly yield a flood of unseen URLs (a fetch-shape change).
 */
export function guardSitemaps(obs: Observation[], state: RadarState): Observation[] {
  const unseen = new Map<string, number>();
  for (const o of obs)
    if (o.baselineId && !state.entities[o.key]) unseen.set(o.baselineId, (unseen.get(o.baselineId) ?? 0) + 1);
  return obs.filter(
    (o) =>
      !o.baselineId ||
      (!!state.baselines?.[o.baselineId] && (unseen.get(o.baselineId) ?? 0) <= MAX_NEW_PER_SITEMAP),
  );
}

/**
 * Clusters worth interrupting someone for: not alerted before, and not already
 * in the radar's memory (the daily report covered anything recorded there, even
 * if it was recorded today).
 */
export function selectAlerts(clusters: Cluster[], alerts: AlertsFile, state?: RadarState): Cluster[] {
  return clusters.filter((c) => {
    if (!c.isNew || c.keys.some((k) => alerts.alerts[k] || state?.entities[k])) return false;
    // Broad orgs (no default domains) publish everything from biology benchmarks to
    // MLX ports; only focused companies, or a focus-domain match, may interrupt.
    if (!c.domains.length) return false;
    if (c.watch && c.members.some((m) => m.defaultDomains?.length)) return true;
    // A domain-keyword HN thread alone needs real traction; anything with a repo/paper/model is a release.
    const hnOnly = c.sources.every((s) => s === "hn");
    return !hnOnly || c.members.some((m) => (m.hnPoints ?? 0) >= ALERT_HN_MIN_POINTS);
  });
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function buildAlertMessage(clusters: Cluster[], domainNames: Record<string, string>): string {
  const lines = ["📡 <b>agents-radar · 新面孔快讯</b>"];
  for (const c of clusters.slice(0, 10)) {
    const tag = [c.watch, ...c.domains.map((d) => domainNames[d] ?? d)].filter(Boolean).join(" · ");
    lines.push(
      `\n• <a href="${escapeHtml(c.primary.url)}">${escapeHtml(c.primary.title)}</a>${tag ? `\n  ${escapeHtml(tag)}` : ""}`,
    );
  }
  if (clusters.length > 10) lines.push(`\n…+${clusters.length - 10}`);
  return lines.join("\n");
}

async function sendTelegram(text: string): Promise<void> {
  const token = process.env["TELEGRAM_BOT_TOKEN"];
  const chat = process.env["TELEGRAM_CHAT_ID"];
  if (!token || !chat) {
    console.log("[radar:alert] TELEGRAM_BOT_TOKEN/TELEGRAM_CHAT_ID not set — message not sent:\n" + text);
    return;
  }
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text, parse_mode: "HTML", disable_web_page_preview: true }),
  });
  if (!res.ok) throw new Error(`Telegram API ${res.status}: ${await res.text()}`);
}

export async function runAlert(now = new Date()): Promise<void> {
  const state = loadState();
  if (!state) {
    console.log("[radar:alert] no radar-state.json yet — the daily `pnpm radar` run must baseline first.");
    return;
  }
  const settings = loadRadarSettings();
  const today = toCstDateStr(now);
  const isKnown = (key: string, baselineId: string) =>
    !!state.entities[key] || !state.baselines?.[baselineId];

  const results = await Promise.all([
    fetchWatchSitemaps(settings, isKnown),
    fetchGithubNewRepos(settings, now, true),
    fetchHfAuthorModels(settings, now),
    fetchHn(settings, now, 6),
  ]);
  results.flatMap((r) => r.errors).forEach((e) => console.warn(`[radar:alert] ${e}`));
  const obs = guardSitemaps(
    results.flatMap((r) => r.observations),
    state,
  );
  const clusters = buildClusters(obs, state, today, (t) => matchDomains(t, settings.domains));
  const alerts = loadAlerts();
  const fresh = selectAlerts(clusters, alerts, state);
  console.log(`[radar:alert] ${obs.length} observations, ${fresh.length} new alerts`);
  if (!fresh.length) return;

  const names = Object.fromEntries(settings.domains.map((d) => [d.id, d.name.zh]));
  await sendTelegram(buildAlertMessage(fresh, names));
  for (const c of fresh) {
    for (const k of c.keys) {
      alerts.alerts[k] = {
        title: c.primary.title,
        url: c.primary.url,
        at: now.toISOString(),
        domains: c.domains,
        ...(c.watch ? { watch: c.watch } : {}),
      };
    }
  }
  saveAlerts(alerts, now);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runAlert().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
