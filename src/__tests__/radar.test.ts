import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it, expect } from "vitest";
import { DEFAULT_DOMAINS, matchDomains, parseRadar, toPattern } from "../radar/domains.ts";
import {
  buildGithubQueries,
  foldDerivatives,
  githubKey,
  modelToObservation,
  paperToObservation,
  parseFeed,
} from "../radar/sources.ts";
import {
  backfillFromDigests,
  buildClusters,
  emptyState,
  extractKeys,
  markMentionedInDigests,
  mentionNames,
  mentionPattern,
  updateState,
  velocityOf,
} from "../radar/state.ts";
import { radarHighlights, renderReport, renderRow, selectSections } from "../radar/render.ts";
import type { Observation } from "../radar/types.ts";

const classify = (t: string) => matchDomains(t, DEFAULT_DOMAINS);

function repo(name: string, stars: number, createdAt: string, extra: Partial<Observation> = {}): Observation {
  return {
    key: githubKey(`https://github.com/${name}`)!,
    kind: "repo",
    source: "github",
    title: name,
    url: `https://github.com/${name}`,
    description: "",
    metric: stars,
    createdAt,
    links: [],
    matchText: name,
    fetchedFor: [],
    ...extra,
  };
}

describe("domains", () => {
  it("matches plain keywords case-insensitively and /regex/ keywords as regex", () => {
    expect(toPattern("World Model").test("a WORLD MODEL for games")).toBe(true);
    expect(toPattern("/\\bvla\\b/").test("a new VLA policy")).toBe(true);
    expect(toPattern("/\\bvla\\b/").test("vlad")).toBe(false);
    expect(toPattern("a.b").test("axb")).toBe(false);
  });

  it("classifies text into domains", () => {
    expect(classify("EponaX: training world-action models")).toEqual(["world-model"]);
    expect(classify("Wan2.2 text-to-video")).toEqual(["video-gen"]);
    expect(classify("data manipulation in pandas")).toEqual([]);
  });

  it("falls back to defaults and parses a custom domain", () => {
    expect(parseRadar(undefined).domains.map((d) => d.id)).toEqual(["world-model", "video-gen", "embodied"]);
    const s = parseRadar({
      github_min_stars: 50,
      domains: [{ id: "speech", name: "Speech", keywords: ["tts"] }],
    });
    expect(s.githubMinStars).toBe(50);
    expect(s.domains[0]).toMatchObject({ id: "speech", name: { zh: "Speech", en: "Speech" }, icon: "🔹" });
    expect(s.labFeeds.length).toBeGreaterThan(0);
  });

  it("builds created-window GitHub queries, not pushed-window", () => {
    const q = buildGithubQueries(DEFAULT_DOMAINS[0]!, "2026-11-18", 15);
    expect(q[0]).toBe("topic:world-model created:>2026-11-18 stars:>=15");
    expect(q.at(-1)).toBe('"world model" in:name,description created:>2026-11-18 stars:>=15');
  });
});

describe("sources", () => {
  it("normalizes GitHub URLs to one key", () => {
    expect(githubKey("https://github.com/Foo/Bar.git")).toBe("gh:foo/bar");
    expect(githubKey("see https://github.com/foo/bar/tree/main")).toBe("gh:foo/bar");
    expect(githubKey(null)).toBeNull();
  });

  it("links a paper to its repo and a model to its paper", () => {
    const p = paperToObservation({
      paper: {
        id: "2611.35081",
        title: "EponaX",
        upvotes: 113,
        githubRepo: "https://github.com/GarlicBa/EponaX",
      },
    });
    expect(p.key).toBe("arxiv:2611.35081");
    expect(p.links).toEqual(["gh:garlicba/eponax"]);
    const m = modelToObservation({ id: "Org/EponaX-7B", likes: 9, tags: ["arxiv:2611.35081", "robotics"] });
    expect(m.key).toBe("hf:org/eponax-7b");
    expect(m.links).toEqual(["arxiv:2611.35081"]);
  });

  it("parses RSS and Atom", () => {
    const rss = `<rss><channel><item><title><![CDATA[Genie &amp; friends]]></title><link>https://x.org/a</link>
      <pubDate>Mon, 30 Nov 2026 10:00:00 GMT</pubDate><description>&lt;p&gt;Hi&lt;/p&gt;</description></item></channel></rss>`;
    const atom = `<feed><entry><title>Post</title><link rel="alternate" href="https://y.org/b"/>
      <updated>2026-11-30T10:00:00Z</updated><summary>S</summary></entry></feed>`;
    expect(parseFeed(rss)).toEqual([
      {
        title: "Genie & friends",
        link: "https://x.org/a",
        published: "Mon, 30 Nov 2026 10:00:00 GMT",
        summary: "Hi",
      },
    ]);
    expect(parseFeed(atom)[0]).toMatchObject({
      title: "Post",
      link: "https://y.org/b",
      published: "2026-11-30T10:00:00Z",
    });
  });
});

describe("state", () => {
  it("extracts canonical keys from digest markdown", () => {
    const md =
      "[a](https://github.com/Foo/Bar) [m](https://huggingface.co/Wan-AI/Wan2.2) " +
      "[p](https://huggingface.co/papers/2611.12345) [x](https://arxiv.org/abs/2611.54321) " +
      "[d](https://huggingface.co/datasets/a/b)";
    expect(extractKeys(md).sort()).toEqual(
      ["arxiv:2611.12345", "arxiv:2611.54321", "gh:foo/bar", "hf:wan-ai/wan2.2"].sort(),
    );
  });

  it("backfills first-seen dates from past digests only", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "radar-"));
    fs.mkdirSync(path.join(dir, "2026-11-20"));
    fs.mkdirSync(path.join(dir, "2026-11-25"));
    fs.mkdirSync(path.join(dir, "2026-12-02"));
    fs.writeFileSync(path.join(dir, "2026-11-20", "a.md"), "https://github.com/old/repo");
    fs.writeFileSync(
      path.join(dir, "2026-11-25", "a.md"),
      "https://github.com/old/repo https://github.com/mid/repo",
    );
    fs.writeFileSync(path.join(dir, "2026-12-02", "a.md"), "https://github.com/today/repo");
    const s = emptyState("2026-12-02");
    expect(backfillFromDigests(s, dir, "2026-12-02")).toBe(2);
    expect(s.entities["gh:old/repo"]!.firstSeen).toBe("2026-11-20");
    expect(s.entities["gh:today/repo"]).toBeUndefined();
  });

  it("estimates growth from age when there is no snapshot, measures it when there is", () => {
    const o = repo("a/b", 100, "2026-11-28T00:00:00Z");
    expect(velocityOf(o, undefined, "2026-12-02")).toEqual({ velocity: 25, measured: false });
    const rec = { ...emptyRecord(), metrics: { "2026-11-30": 40 } };
    expect(velocityOf(o, rec, "2026-12-02")).toEqual({ velocity: 30, measured: true });
  });

  it("merges paper + repo + model into one cluster and marks novelty against memory", () => {
    const paper = paperToObservation({
      paper: {
        id: "2611.35081",
        title: "EponaX world-action models",
        upvotes: 113,
        githubRepo: "https://github.com/x/eponax",
      },
    });
    const code = repo("x/eponax", 300, "2026-11-29T00:00:00Z");
    const model = modelToObservation({ id: "x/EponaX-7B", likes: 20, tags: ["arxiv:2611.35081"] });
    const old = repo("big/old", 90_000, "2024-01-01T00:00:00Z");

    const state = emptyState("2026-12-02");
    state.entities["gh:big/old"] = {
      ...emptyRecord(),
      firstSeen: "2026-11-01",
      metrics: { "2026-12-01": 89_000 },
    };

    const clusters = buildClusters([paper, code, model, old], state, "2026-12-02", classify);
    expect(clusters).toHaveLength(2);
    const epona = clusters.find((c) => c.keys.includes("gh:x/eponax"))!;
    expect(epona.keys.sort()).toEqual(["arxiv:2611.35081", "gh:x/eponax", "hf:x/eponax-7b"]);
    expect(epona.primary.kind).toBe("paper");
    expect(epona.isNew).toBe(true);
    expect(epona.domains).toEqual(["world-model"]);
    expect(epona.sources.length).toBe(3);

    const big = clusters.find((c) => c.keys.includes("gh:big/old"))!;
    expect(big.isNew).toBe(false);
    expect(big.firstSeen).toBe("2026-11-01");
    expect(big.velocity).toBe(1000);
    expect(big.velocityMeasured).toBe(true);
    // A multi-source first sighting outranks a big repo that is merely growing.
    expect(clusters[0]).toBe(epona);

    updateState(state, clusters, "2026-12-02");
    expect(state.entities["gh:x/eponax"]).toMatchObject({
      firstSeen: "2026-12-02",
      metrics: { "2026-12-02": 300 },
    });
    // Running again the same day keeps it new (idempotent re-runs).
    expect(buildClusters([code], state, "2026-12-02", classify)[0]!.isNew).toBe(true);
    // The next day it is no longer new and has a measured growth rate.
    const next = buildClusters([{ ...code, metric: 420 }], state, "2026-12-03", classify)[0]!;
    expect(next).toMatchObject({ isNew: false, velocity: 120, velocityMeasured: true });
  });
});

describe("render", () => {
  it("routes clusters into sections and renders both languages", () => {
    const state = emptyState("2026-12-02");
    const obs = [
      repo("a/world", 200, "2026-11-30T00:00:00Z", {
        fetchedFor: ["world-model"],
        description: "pipe | test",
      }),
      paperToObservation({ paper: { id: "2611.00001", title: "A tokenizer study", upvotes: 40 } }),
    ];
    const sections = selectSections(buildClusters(obs, state, "2026-12-02", classify), DEFAULT_DOMAINS);
    expect(sections.byDomain[0]!.fresh.map((c) => c.primary.title)).toEqual(["a/world"]);
    expect(sections.global.map((c) => c.primary.title)).toEqual(["A tokenizer study"]);

    const zh = renderReport({
      lang: "zh",
      date: "2026-12-02",
      generatedAt: "x",
      sections,
      domains: DEFAULT_DOMAINS,
      errors: ["github: HTTP 403"],
      firstRun: true,
    });
    expect(zh).toContain("# AI 新面孔雷达 2026-12-02");
    expect(zh).toContain("pipe \\| test");
    expect(zh).toContain("≈+100/天");
    expect(zh).toContain("⚠️ github: HTTP 403");
    expect(radarHighlights(sections, "en")[0]).toBe("🌍 a/world (+100/day)");
  });
});

function emptyRecord() {
  return {
    title: "",
    url: "",
    kind: "repo" as const,
    firstSeen: "2026-11-01",
    lastSeen: "2026-12-01",
    sources: [],
    domains: [],
    metrics: {} as Record<string, number>,
  };
}

describe("regressions", () => {
  it("does not share fetchedFor between models from the same request", () => {
    const shared: string[] = [];
    const a = modelToObservation({ id: "a/x" }, shared);
    const b = modelToObservation({ id: "b/y" }, shared);
    a.fetchedFor.push("video-gen");
    expect(b.fetchedFor).toEqual([]);
  });

  it("never announces an old item as new, and shows a paper's unobserved repo", () => {
    const state = emptyState("2026-12-02");
    const old = repo("old/model", 5000, "2025-01-01T00:00:00Z");
    expect(buildClusters([old], state, "2026-12-02", classify)[0]!.isNew).toBe(false);

    const paper = paperToObservation({
      paper: { id: "2611.1", title: "P", upvotes: 9, githubRepo: "https://github.com/a/code" },
    });
    const c = buildClusters([paper], state, "2026-12-02", classify)[0]!;
    const row = renderRow(c, "en");
    expect(row).toContain("[💻](https://github.com/a/code)");
    expect(row).toContain("| ▲ 9 | – |");
  });
});

describe("derivatives", () => {
  it("folds trending fine-tunes into their trending base model", () => {
    const base = modelToObservation({ id: "lab/Base", likes: 100, downloads: 1000 });
    const q1 = modelToObservation({
      id: "x/Base-GGUF",
      downloads: 99,
      tags: ["base_model:lab/Base", "base_model:quantized:lab/Base"],
    });
    const q2 = modelToObservation({ id: "y/Base-ft", downloads: 99, tags: ["base_model:lab/Base"] });
    const orphan = modelToObservation({ id: "z/Other-ft", downloads: 99, tags: ["base_model:gone/Other"] });
    expect(q1.baseModel).toBe("hf:lab/base");
    const out = foldDerivatives([base, q1, q2, orphan]);
    expect(out.map((o) => o.title)).toEqual(["lab/Base", "z/Other-ft"]);
    expect(out[0]!.description).toContain("2 trending derivatives");
  });
});

describe("name mentions", () => {
  it("derives distinctive names and drops generic suffixes", () => {
    expect(mentionNames(modelToObservation({ id: "moonshotai/Kimi-K3.1-Pro" }))).toEqual(["Kimi-K3.1-Pro"]);
    expect(mentionNames(modelToObservation({ id: "x/Foo-Coder-7B-Instruct-GGUF" }))).toEqual(["Foo-Coder"]);
    expect(
      mentionNames(paperToObservation({ paper: { id: "1", title: "EponaX: Recipes for World Models" } })),
    ).toEqual(["EponaX"]);
    // Plain common words and short names are not distinctive.
    expect(mentionNames(repo("a/agents", 1, "2026-12-01T00:00:00Z"))).toEqual([]);
    expect(mentionNames(repo("a/Rx", 1, "2026-12-01T00:00:00Z"))).toEqual([]);
  });

  it("matches across -, _ and space but not inside longer words", () => {
    const re = mentionPattern("Kimi-K3.1-Pro");
    expect(re.test("the new Kimi K3.1 Pro model")).toBe(true);
    expect(re.test("kimi_k3.1-pro")).toBe(true);
    expect(re.test("Kimi-K3.1-Professional")).toBe(false);
    expect(re.test("Kimi-K3x1-Pro")).toBe(false);
  });

  it("marks unseen observations named in earlier digests as known since the first mention", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "radar-m-"));
    for (const [d, f, body] of [
      ["2026-11-20", "ai-hn.md", "nothing"],
      ["2026-11-21", "ai-hn.md", "Inkling 2 Mini is out"],
      ["2026-11-22", "ai-web.md", "Inkling-2-Mini again"],
      ["2026-11-22", "ai-radar.md", "CleanJepa (radar quoting itself)"],
      ["2026-12-02", "ai-hn.md", "Brand-NewThing today"],
    ] as const) {
      fs.mkdirSync(path.join(dir, d), { recursive: true });
      fs.writeFileSync(path.join(dir, d, f), body);
    }
    const state = emptyState("2026-12-02");
    const obs = [
      modelToObservation({ id: "thinkingmachines/Inkling-2-Mini" }),
      repo("x/CleanJepa", 60, "2026-12-01T00:00:00Z"),
      repo("y/Brand-NewThing", 60, "2026-12-01T00:00:00Z"),
    ];
    expect(markMentionedInDigests(state, obs, dir, "2026-12-02")).toBe(1);
    expect(state.entities["hf:thinkingmachines/inkling-2-mini"]!.firstSeen).toBe("2026-11-21");
    const clusters = buildClusters(obs, state, "2026-12-02", classify);
    expect(
      clusters
        .filter((c) => c.isNew)
        .map((c) => c.primary.title)
        .sort(),
    ).toEqual(["x/CleanJepa", "y/Brand-NewThing"]);
  });
});
