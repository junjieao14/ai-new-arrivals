/**
 * Radar settings: the `radar:` section of config.yml.
 *
 * A domain is a field you want to hear about first (world models, video
 * generation, embodied AI, …). Each one says where to look: GitHub topics,
 * a few free-text GitHub queries, Hugging Face pipeline tags, and keywords used
 * to classify papers, models and blog posts that were fetched without a domain.
 */

import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import type { DomainConfig, LabFeed, RadarSettings } from "./types.ts";

interface RawDomain {
  id?: string;
  name?: string | { zh?: string; en?: string };
  icon?: string;
  github_topics?: string[];
  github_queries?: string[];
  keywords?: string[];
  hf_pipeline_tags?: string[];
}

interface RawRadar {
  github_window_days?: number;
  github_min_stars?: number;
  paper_days?: number;
  feed_max_age_days?: number;
  domains?: RawDomain[];
  lab_feeds?: Array<{ name?: string; url?: string }>;
}

export const DEFAULT_DOMAINS: DomainConfig[] = [
  {
    id: "world-model",
    name: { zh: "世界模型", en: "World Models" },
    icon: "🌍",
    githubTopics: ["world-model", "world-models", "video-world-model", "world-simulator"],
    githubQueries: ['"world model"'],
    keywords: [
      "world model",
      "world-model",
      "world simulator",
      "world-action model",
      "interactive video",
      "/neural (game )?engine/",
      "/playable (world|game)/",
    ],
    hfPipelineTags: [],
  },
  {
    id: "video-gen",
    name: { zh: "视频生成", en: "Video Generation" },
    icon: "🎬",
    githubTopics: ["video-generation", "text-to-video", "image-to-video", "video-diffusion"],
    githubQueries: [],
    keywords: [
      "video generation",
      "video generator",
      "text-to-video",
      "image-to-video",
      "video diffusion",
      "/\\bt2v\\b/",
      "/\\bi2v\\b/",
      "video editing",
      "talking head",
    ],
    hfPipelineTags: ["text-to-video", "image-to-video"],
  },
  {
    id: "embodied",
    name: { zh: "具身智能", en: "Embodied AI" },
    icon: "🤖",
    githubTopics: ["embodied-ai", "vision-language-action", "robot-learning", "humanoid-robot"],
    githubQueries: [],
    keywords: [
      "embodied",
      "vision-language-action",
      "/\\bvla\\b/",
      "robot",
      "humanoid",
      "/(robotic|dexterous) manipulation/",
      "locomotion",
      "sim-to-real",
      "physical ai",
    ],
    hfPipelineTags: ["robotics"],
  },
];

export const DEFAULT_LAB_FEEDS: LabFeed[] = [
  { name: "Google DeepMind", url: "https://deepmind.google/blog/rss.xml" },
  { name: "Google Research", url: "https://research.google/blog/rss/" },
  { name: "Hugging Face Blog", url: "https://huggingface.co/blog/feed.xml" },
  { name: "NVIDIA Blog", url: "https://blogs.nvidia.com/feed/" },
  { name: "Mistral AI", url: "https://mistral.ai/rss.xml" },
  { name: "Berkeley AI Research", url: "https://bair.berkeley.edu/blog/feed.xml" },
];

export const DEFAULT_RADAR: RadarSettings = {
  githubWindowDays: 14,
  githubMinStars: 15,
  paperDays: 2,
  feedMaxAgeDays: 3,
  domains: DEFAULT_DOMAINS,
  labFeeds: DEFAULT_LAB_FEEDS,
};

function strList(v: unknown): string[] {
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && x.trim() !== "") : [];
}

function posInt(v: unknown, fallback: number): number {
  return typeof v === "number" && Number.isFinite(v) && v > 0 ? Math.floor(v) : fallback;
}

export function parseDomain(d: RawDomain): DomainConfig | null {
  if (!d?.id) return null;
  const name =
    typeof d.name === "string"
      ? { zh: d.name, en: d.name }
      : { zh: d.name?.zh ?? d.name?.en ?? d.id, en: d.name?.en ?? d.name?.zh ?? d.id };
  return {
    id: d.id,
    name,
    icon: typeof d.icon === "string" && d.icon.trim() ? d.icon.trim() : "🔹",
    githubTopics: strList(d.github_topics),
    githubQueries: strList(d.github_queries),
    keywords: strList(d.keywords),
    hfPipelineTags: strList(d.hf_pipeline_tags),
  };
}

export function parseRadar(raw: RawRadar | undefined): RadarSettings {
  if (!raw) return DEFAULT_RADAR;
  const domains = Array.isArray(raw.domains)
    ? raw.domains.map(parseDomain).filter((d): d is DomainConfig => d !== null)
    : [];
  const labFeeds = Array.isArray(raw.lab_feeds)
    ? raw.lab_feeds
        .filter((f) => typeof f?.url === "string" && f.url.startsWith("http"))
        .map((f) => ({ name: f.name ?? f.url!, url: f.url! }))
    : [];
  return {
    githubWindowDays: posInt(raw.github_window_days, DEFAULT_RADAR.githubWindowDays),
    githubMinStars: posInt(raw.github_min_stars, DEFAULT_RADAR.githubMinStars),
    paperDays: posInt(raw.paper_days, DEFAULT_RADAR.paperDays),
    feedMaxAgeDays: posInt(raw.feed_max_age_days, DEFAULT_RADAR.feedMaxAgeDays),
    domains: domains.length ? domains : DEFAULT_DOMAINS,
    labFeeds: Array.isArray(raw.lab_feeds) ? labFeeds : DEFAULT_LAB_FEEDS,
  };
}

export function loadRadarSettings(configPath = "config.yml"): RadarSettings {
  const resolved = path.resolve(configPath);
  if (!fs.existsSync(resolved)) return DEFAULT_RADAR;
  const raw = yaml.load(fs.readFileSync(resolved, "utf-8")) as { radar?: RawRadar } | undefined;
  return parseRadar(raw?.radar);
}

// ---------------------------------------------------------------------------
// Keyword matching
// ---------------------------------------------------------------------------

const patternCache = new Map<string, RegExp>();

/** `/…/` is a regex; anything else is a literal, matched case-insensitively. */
export function toPattern(keyword: string): RegExp {
  let re = patternCache.get(keyword);
  if (re) return re;
  const m = keyword.match(/^\/(.+)\/$/);
  re = m ? new RegExp(m[1]!, "i") : new RegExp(keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
  patternCache.set(keyword, re);
  return re;
}

/** Domain ids whose keywords match `text`. */
export function matchDomains(text: string, domains: DomainConfig[]): string[] {
  return domains.filter((d) => d.keywords.some((k) => toPattern(k).test(text))).map((d) => d.id);
}
