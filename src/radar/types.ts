/**
 * Shared types for the radar pipeline (src/radar/).
 *
 * The radar answers one question the other reports cannot: "what appeared for
 * the first time today, and how fast is it growing?" Every observation is keyed
 * by a canonical entity key so the same thing seen on several sources (a paper,
 * its GitHub repo, its Hugging Face weights) collapses into one row.
 */

import type { Lang } from "../i18n.ts";

/** Canonical entity key: `gh:owner/repo`, `hf:org/model`, `arxiv:2611.12345`, `url:https://…`. */
export type EntityKey = string;

export type SourceId = "github" | "hf-papers" | "hf-models" | "lab-feed";

export type EntityKind = "repo" | "paper" | "model" | "post";

/** One item as returned by a fetcher, before state/scoring. */
export interface Observation {
  key: EntityKey;
  kind: EntityKind;
  source: SourceId;
  title: string;
  url: string;
  description: string;
  /** Growth metric for this kind: GitHub stars, HF likes, HF paper upvotes. Absent for posts. */
  metric?: number;
  /** ISO timestamp the item itself was created/published (repo creation, model upload, paper date). */
  createdAt?: string;
  /** Other entity keys this item points to (paper → repo, model → arxiv paper). */
  links: EntityKey[];
  /** Text used for domain matching (title + description + topics/tags). */
  matchText: string;
  /** Domain ids this observation was explicitly fetched for (e.g. a topic query). */
  fetchedFor: string[];
  /** HF only: the model this one was fine-tuned/quantized/adapted from. */
  baseModel?: EntityKey;
  /** Free-form extra label shown in the table (language, pipeline tag, org, feed name). */
  extra?: string;
}

export interface DomainConfig {
  id: string;
  name: Record<Lang, string>;
  /** Emoji shown before the domain heading. */
  icon: string;
  githubTopics: string[];
  /** GitHub free-text queries (searched in name/description). Use sparingly: search API is rate-limited. */
  githubQueries: string[];
  /** Case-insensitive patterns; plain strings or `/regex/`. */
  keywords: string[];
  hfPipelineTags: string[];
}

export interface LabFeed {
  name: string;
  url: string;
}

export interface RadarSettings {
  /** Only GitHub repos created within this many days are searched. */
  githubWindowDays: number;
  /** Minimum stars for a GitHub repo to be considered at all. */
  githubMinStars: number;
  /** How many past days of HF Daily Papers to scan. */
  paperDays: number;
  /** Feed items older than this are ignored even if unseen (protects the first run). */
  feedMaxAgeDays: number;
  domains: DomainConfig[];
  labFeeds: LabFeed[];
}

export interface EntityRecord {
  title: string;
  url: string;
  kind: EntityKind;
  /** CST date (YYYY-MM-DD) the radar — or a past digest, when backfilled — first saw it. */
  firstSeen: string;
  lastSeen: string;
  sources: SourceId[];
  domains: string[];
  /** CST date → metric value. Trimmed to the last METRIC_HISTORY_DAYS entries. */
  metrics: Record<string, number>;
  createdAt?: string;
  /** True when firstSeen came from scanning old digests rather than a radar run. */
  backfilled?: boolean;
}

export interface RadarState {
  version: 1;
  updated: string;
  entities: Record<EntityKey, EntityRecord>;
}

/** A group of observations that refer to the same thing, after link-merging. */
export interface Cluster {
  keys: EntityKey[];
  primary: Observation;
  members: Observation[];
  sources: SourceId[];
  domains: string[];
  /** True when no key in the cluster was known before today. */
  isNew: boolean;
  /** Earliest firstSeen across the cluster (today when new). */
  firstSeen: string;
  /** Metric growth per day of the primary member (stars/day, likes/day, upvotes). */
  velocity: number;
  /** Whether velocity came from two snapshots (true) or was estimated from age (false). */
  velocityMeasured: boolean;
  /** Kind of the member the velocity came from. */
  velocityKind?: EntityKind;
  score: number;
}
