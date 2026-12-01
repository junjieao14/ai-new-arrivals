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

export type SourceId =
  | "github"
  | "hf-papers"
  | "hf-models"
  | "lab-feed"
  /** New page in a watched company's sitemap (covers closed-source launches). */
  | "site"
  /** Hacker News story (any score) matching a watch query or a domain keyword. */
  | "hn";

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
  /** Watch-list entry that produced this observation (company/lab name). */
  watch?: string;
  /** Watch-source id when this source must be baselined on first sight (sitemaps). */
  baselineId?: string;
  /** HN discussion link and score, when the observation came from Hacker News. */
  hnUrl?: string;
  hnPoints?: number;
  /** Domains to assume when no keyword matches (a focused company's pages). */
  defaultDomains?: string[];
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

/**
 * A company or lab watched directly, whether or not it open-sources anything.
 * Every field is optional; each one adds a way to notice a launch on day one.
 */
export interface WatchEntry {
  name: string;
  /** Domains assumed for its items when no keyword matches; leave empty for broad orgs. */
  domains: string[];
  /** Sitemap (or sitemap index) whose NEW URLs are treated as launches. */
  sitemap?: string;
  /** Only URLs whose path starts with one of these count (e.g. /blog/). Empty = all except junk. */
  sitemapPrefixes: string[];
  /** GitHub users/orgs whose newly created repos are reported regardless of stars or topics. */
  githubOrgs: string[];
  /** Hugging Face authors whose newly uploaded models are reported before they trend. */
  hfAuthors: string[];
  /** Hacker News search terms: company name, X handle (matches story URLs), product names. */
  hnQueries: string[];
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
  /** Hacker News stories below this score are ignored (watch-query hits are exempt). */
  hnMinPoints: number;
  /** Items first seen within this many days keep being re-measured after they drop out of search. */
  trackDays: number;
  domains: DomainConfig[];
  labFeeds: LabFeed[];
  watch: WatchEntry[];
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
  /** True when firstSeen came from scanning old digests or a watch baseline rather than a radar run. */
  backfilled?: boolean;
  /** Kept for items still being tracked, so they can be rendered when re-measured. */
  description?: string;
  extra?: string;
}

export interface RadarState {
  version: 1;
  updated: string;
  entities: Record<EntityKey, EntityRecord>;
  /**
   * Watch sources whose current contents were recorded as known (source id → date).
   * A sitemap's first fetch lists years of pages; they become the baseline, not news.
   */
  baselines?: Record<string, string>;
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
  /** Hacker News discussion of any member. */
  hnUrl?: string;
  /** Watch-list entry behind any member. */
  watch?: string;
  /** Earlier hourly alert for this cluster, if any (ISO time). */
  alertedAt?: string;
  /** Whether velocity came from two snapshots (true) or was estimated from age (false). */
  velocityMeasured: boolean;
  /** Kind of the member the velocity came from. */
  velocityKind?: EntityKind;
  score: number;
}
