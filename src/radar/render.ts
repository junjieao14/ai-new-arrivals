/**
 * Deterministic Markdown rendering for the radar report.
 *
 * Unlike the other reports, the radar body needs no LLM: every number, date and
 * link comes straight from the fetched data, so the zh and en versions are
 * rendered from the same clusters with fixed strings. An optional LLM briefing
 * can be prepended by the caller.
 */

import type { Lang } from "../i18n.ts";
import type { Cluster, DomainConfig, Observation, SourceId } from "./types.ts";

export const RADAR_TEXT = {
  title: { zh: "AI 新面孔雷达", en: "AI New-Arrivals Radar" },
  sources: {
    zh: "数据来源: GitHub 新建仓库 · Hugging Face Daily Papers · Hugging Face 热门模型 · 实验室博客",
    en: "Sources: newly created GitHub repos · Hugging Face Daily Papers · Hugging Face trending models · lab blogs",
  },
  generated: { zh: "生成时间", en: "Generated" },
  legend: {
    zh: "🆕 = 雷达此前从未见过（含历史日报）。增速为两次快照之间的实测值；带 ≈ 的是按创建以来平均估算。⏰ = 已由每小时快讯提前推送。💻 GitHub · 📄 论文 · 🤗 模型 · 📰 博客 · 🏢 公司官网 · 🗞 Hacker News",
    en: "🆕 = never seen before by the radar or any past digest. Growth is measured between snapshots; ≈ means estimated as the average since creation. ⏰ = already pushed by the hourly alert. 💻 GitHub · 📄 paper · 🤗 model · 📰 blog · 🏢 company site · 🗞 Hacker News",
  },
  baseline: {
    zh: "> ℹ️ 这是雷达的第一次运行：历史日报中出现过的链接已作为基线，其余都标为 🆕。「持续升温」需要至少两天的快照，从明天开始出现。",
    en: '> ℹ️ First radar run: links found in past digests were used as the baseline; everything else is marked 🆕. "Heating up" needs at least two daily snapshots and starts tomorrow.',
  },
  briefing: { zh: "今日导读", en: "Today's briefing" },
  multiSource: { zh: "⚡ 多源共振", en: "⚡ Multi-source signals" },
  multiSourceNote: {
    zh: "同一个东西在两个以上来源同时出现（例如论文 + 代码 + 权重），通常意味着是一次完整发布。",
    en: "The same thing appearing on two or more sources at once (e.g. paper + code + weights) usually means a complete release.",
  },
  focus: { zh: "🔭 关注领域", en: "🔭 Focus domains" },
  firstSeen: { zh: "🆕 首次出现", en: "🆕 First seen" },
  heating: { zh: "📈 持续升温", en: "📈 Heating up" },
  noneNew: { zh: "今天没有新面孔。", en: "Nothing new today." },
  noneHeating: { zh: "暂无（需要至少两天的快照）。", en: "None yet (needs at least two daily snapshots)." },
  global: { zh: "🌐 关注领域之外的新面孔", en: "🌐 New arrivals outside the focus domains" },
  globalNote: {
    zh: "按热度排序的全领域论文和模型，用来发现你还没想到要关注的方向。",
    en: "Papers and models from every field, ranked by heat — for directions you have not thought to follow yet.",
  },
  labs: { zh: "📰 其他官网与博客文章", en: "📰 Other lab and company posts" },
  labsSummary: {
    zh: (n: number) => `${n} 篇与关注领域无关的文章（点击展开）`,
    en: (n: number) => `${n} posts outside the focus domains (click to expand)`,
  },
  launches: { zh: "📣 公司发布与社区讨论", en: "📣 Company launches and discussions" },
  filtered: {
    zh: "🛡️ 已过滤的疑似刷星仓库（星多但几乎没人 fork，常见于投毒仓库，故不附链接）",
    en: "🛡️ Filtered as suspected star farming (many stars, almost no forks — a malware-lure pattern; deliberately not linked)",
  },
  noneLabs: { zh: "过去几天没有新文章。", en: "No new posts in the last few days." },
  status: { zh: "数据源状态", en: "Source status" },
  allOk: { zh: "所有数据源正常。", en: "All sources OK." },
  today: { zh: "🆕 今日", en: "🆕 today" },
  perDay: { zh: "/天", en: "/day" },
  head: {
    zh: "| 名称 | 来源 | 热度 | 增速 | 首次出现 | 简介 |\n| :--- | :---: | ---: | ---: | :---: | :--- |",
    en: "| Name | Sources | Heat | Growth | First seen | Summary |\n| :--- | :---: | ---: | ---: | :---: | :--- |",
  },
  labHead: {
    zh: "| 文章 | 来源 | 发布 |\n| :--- | :--- | :---: |",
    en: "| Post | Source | Published |\n| :--- | :--- | :---: |",
  },
} as const;

const SOURCE_ICON: Record<SourceId, string> = {
  github: "💻",
  "hf-papers": "📄",
  "hf-models": "🤗",
  "lab-feed": "📰",
  site: "🏢",
  hn: "🗞",
};
const METRIC_ICON: Record<Observation["kind"], string> = { repo: "⭐", paper: "▲", model: "❤", post: "" };

/** Escape text that comes from third parties so it cannot break the table or inject markup/links. */
export function cell(s: string): string {
  return s
    .replace(/\\/g, "\\\\")
    .replace(/\|/g, "\\|")
    .replace(/\[/g, "\\[")
    .replace(/\]/g, "\\]")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\s+/g, " ")
    .trim();
}

function fmt(n: number): string {
  return n.toLocaleString("en-US", { maximumFractionDigits: n < 10 ? 1 : 0 });
}

export function renderRow(c: Cluster, lang: Lang): string {
  const p = c.primary;
  const others = c.members.filter((m) => m.key !== p.key).map((m) => `[${SOURCE_ICON[m.source]}](${m.url})`);
  if (c.hnUrl && p.source !== "hn") others.push(`[🗞](${c.hnUrl})`);
  // Linked code that no fetcher observed today (e.g. a paper's repo without a matching topic).
  for (const k of new Set(c.members.flatMap((m) => m.links))) {
    if (k.startsWith("gh:") && !c.keys.includes(k)) others.push(`[💻](https://github.com/${k.slice(3)})`);
  }
  const name = `[${cell(p.title)}](${p.url})${others.length ? ` ${others.join(" ")}` : ""}`;
  const sources = c.sources.map((s) => SOURCE_ICON[s]).join("");
  const heat = c.members
    .filter((m) => m.metric != null)
    .map((m) => `${METRIC_ICON[m.kind]} ${fmt(m.metric!)}`)
    .join(" · ");
  // Paper upvotes are already shown as heat; an unmeasured "rate" would just repeat them.
  const paperOnly = c.velocityKind === "paper" && !c.velocityMeasured;
  const growth =
    c.velocity > 0 && !paperOnly
      ? `${c.velocityMeasured ? "" : "≈"}+${fmt(c.velocity)}${RADAR_TEXT.perDay[lang]}`
      : "–";
  const seen = (c.isNew ? RADAR_TEXT.today[lang] : c.firstSeen) + (c.alertedAt ? " ⏰" : "");
  const extra = p.extra ? `\`${cell(p.extra)}\` ` : "";
  return `| ${name} | ${sources} | ${heat || "–"} | ${growth} | ${seen} | ${extra}${cell(p.description)} |`;
}

function table(rows: Cluster[], lang: Lang): string {
  return [RADAR_TEXT.head[lang], ...rows.map((c) => renderRow(c, lang))].join("\n");
}

export interface RadarSections {
  multiSource: Cluster[];
  byDomain: Array<{ domain: DomainConfig; fresh: Cluster[]; heating: Cluster[]; launches: Cluster[] }>;
  global: Cluster[];
  /** Lab/company posts that match no focus domain (collapsed in the report). */
  labs: Cluster[];
  /** Repos dropped as suspected star farming. */
  filtered: Array<{ title: string; reason: string }>;
}

export const LIMITS = { multiSource: 8, fresh: 8, heating: 5, global: 10, launches: 8 };

/** Split scored clusters into report sections. Clusters must be sorted by score. */
export function selectSections(
  clusters: Cluster[],
  domains: DomainConfig[],
  filtered: RadarSections["filtered"] = [],
): RadarSections {
  const nonPost = clusters.filter((c) => c.primary.kind !== "post");
  const posts = clusters.filter((c) => c.primary.kind === "post" && c.isNew);
  const multiSource = nonPost.filter((c) => c.sources.length >= 2 && c.isNew).slice(0, LIMITS.multiSource);
  const byDomain = domains.map((domain) => {
    const inDomain = nonPost.filter((c) => c.domains.includes(domain.id));
    return {
      domain,
      fresh: inDomain.filter((c) => c.isNew).slice(0, LIMITS.fresh),
      heating: inDomain
        .filter((c) => !c.isNew && c.velocityMeasured && c.velocity > 0)
        .sort((a, b) => b.velocity - a.velocity)
        .slice(0, LIMITS.heating),
      // Company pages, lab posts and HN threads get their own list: they carry no
      // stars/upvotes, so in a single ranked table papers would always crowd them out.
      // Watched companies first, then by score.
      launches: posts
        .filter((c) => c.domains.includes(domain.id))
        .sort((a, b) => Number(!!b.watch) - Number(!!a.watch) || b.score - a.score)
        .slice(0, LIMITS.launches),
    };
  });
  const global = nonPost.filter((c) => c.isNew && c.domains.length === 0).slice(0, LIMITS.global);
  // HN threads outside the focus domains are the HN report's job; keep only lab/company posts here.
  const labs = posts
    .filter((c) => c.domains.length === 0 && !c.sources.every((s) => s === "hn"))
    .sort((a, b) => (b.primary.createdAt ?? "").localeCompare(a.primary.createdAt ?? ""));
  return { multiSource, byDomain, global, labs, filtered };
}

/** One bullet for a company page / lab post / HN thread. */
export function launchLine(c: Cluster): string {
  const p = c.primary;
  const who = c.watch ?? p.extra ?? "";
  const hn =
    c.hnUrl && p.source !== "hn"
      ? ` · [🗞 HN](${c.hnUrl})`
      : p.source === "hn" && p.hnUrl
        ? ` · [🗞 HN](${p.hnUrl})`
        : "";
  const when = (p.createdAt ?? "").slice(0, 10);
  const alerted = c.alertedAt ? " ⏰" : "";
  const desc = p.description && p.source !== "hn" ? ` — ${cell(p.description)}` : "";
  return `- ${c.sources.map((s) => SOURCE_ICON[s]).join("")} **[${cell(p.title)}](${p.url})** · ${cell(who)}${when ? ` · ${when}` : ""}${hn}${alerted}${desc}`;
}

export function renderReport(opts: {
  lang: Lang;
  date: string;
  generatedAt: string;
  sections: RadarSections;
  domains: DomainConfig[];
  errors: string[];
  notes?: string[];
  firstRun: boolean;
  briefing?: string;
  footer?: string;
}): string {
  const { lang, date, sections: s } = opts;
  const out: string[] = [
    `# ${RADAR_TEXT.title[lang]} ${date}`,
    "",
    `> ${RADAR_TEXT.sources[lang]} | ${RADAR_TEXT.generated[lang]}: ${opts.generatedAt}`,
    `>`,
    `> ${RADAR_TEXT.legend[lang]}`,
    "",
  ];
  if (opts.firstRun) out.push(RADAR_TEXT.baseline[lang], "");
  out.push("---", "");

  if (opts.briefing?.trim())
    out.push(`## ${RADAR_TEXT.briefing[lang]}`, "", opts.briefing.trim(), "", "---", "");

  if (s.multiSource.length) {
    out.push(
      `## ${RADAR_TEXT.multiSource[lang]}`,
      "",
      RADAR_TEXT.multiSourceNote[lang],
      "",
      table(s.multiSource, lang),
      "",
    );
  }

  out.push(`## ${RADAR_TEXT.focus[lang]}`, "");
  for (const { domain, fresh, heating, launches } of s.byDomain) {
    out.push(`### ${domain.icon} ${domain.name[lang]}`, "");
    if (launches.length) {
      out.push(`**${RADAR_TEXT.launches[lang]}**`, "");
      for (const c of launches) out.push(launchLine(c));
      out.push("");
    }
    out.push(`**${RADAR_TEXT.firstSeen[lang]}**`, "");
    out.push(fresh.length ? table(fresh, lang) : RADAR_TEXT.noneNew[lang], "");
    out.push(`**${RADAR_TEXT.heating[lang]}**`, "");
    out.push(heating.length ? table(heating, lang) : RADAR_TEXT.noneHeating[lang], "");
  }

  out.push(`## ${RADAR_TEXT.global[lang]}`, "", RADAR_TEXT.globalNote[lang], "");
  out.push(s.global.length ? table(s.global, lang) : RADAR_TEXT.noneNew[lang], "");

  out.push(`## ${RADAR_TEXT.labs[lang]}`, "");
  if (s.labs.length) {
    // Mostly corporate announcements outside the focus domains: available, but folded away.
    out.push(`<details><summary>${RADAR_TEXT.labsSummary[lang](s.labs.length)}</summary>`, "");
    out.push(RADAR_TEXT.labHead[lang]);
    for (const c of s.labs) {
      const p = c.primary;
      const when = (p.createdAt ?? "").slice(0, 10) || "–";
      out.push(`| [${cell(p.title)}](${p.url}) | ${cell(p.extra ?? "")} | ${when} |`);
    }
    out.push("", "</details>");
  } else out.push(RADAR_TEXT.noneLabs[lang]);
  out.push("");

  out.push(`## ${RADAR_TEXT.status[lang]}`, "");
  out.push(
    opts.errors.length ? opts.errors.map((e) => `- ⚠️ ${cell(e)}`).join("\n") : RADAR_TEXT.allOk[lang],
  );
  for (const n of opts.notes ?? []) out.push(`- ℹ️ ${cell(n)}`);
  if (s.filtered.length) {
    out.push("", `**${RADAR_TEXT.filtered[lang]}**`, "");
    // Names only, deliberately not linked: these repos are suspected malware lures.
    out.push(s.filtered.map((f) => `\`${f.title}\` (${f.reason})`).join(" · "));
  }

  return out.join("\n") + (opts.footer ?? "") + "\n";
}

/** Short lines for Telegram/Feishu (highlights.json), no LLM needed. */
export function radarHighlights(s: RadarSections, lang: Lang, n = 5): string[] {
  const seen = new Set<string>();
  const lines: string[] = [];
  const push = (c: Cluster, label: string) => {
    if (seen.has(c.primary.key) || lines.length >= n) return;
    seen.add(c.primary.key);
    const p = c.primary;
    // Notifications are read on a phone: keep a paper's short name ("EponaX: Recipes …" → "EponaX").
    const title =
      p.kind === "paper" && p.title.length > 40 && p.title.includes(":") ? p.title.split(":")[0]! : p.title;
    const heat =
      p.kind === "paper" && !c.velocityMeasured
        ? ` (▲${fmt(p.metric ?? 0)})`
        : c.velocity > 0
          ? ` (+${fmt(c.velocity)}${RADAR_TEXT.perDay[lang]})`
          : "";
    lines.push(`${label}${title}${heat}`);
  };
  s.multiSource.slice(0, 2).forEach((c) => push(c, "⚡ "));
  for (const { domain, fresh } of s.byDomain) if (fresh[0]) push(fresh[0], `${domain.icon} `);
  s.global.forEach((c) => push(c, "🌐 "));
  return lines;
}
