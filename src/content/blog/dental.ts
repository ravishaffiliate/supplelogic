/**
 * The 25-article dental series, in publishing-priority order.
 *
 * Phase 1 — bottom-of-funnel supplement topics (#22, #23, #24, #25, #21)
 * Phase 2 — "vs." comparison topics (#1, #10, #11, #16, #19)
 * Phase 3 — broad informational feeders (the rest)
 *
 * Publish times are assigned in that order (newest first), so Phase 1 leads
 * the blog index. To schedule future posts, move PUBLISH_START.
 */

import type { StaticBlogPost } from "./types";
import { S, type DraftPost } from "./slugs";
import { SUPPLEMENT_POSTS } from "./posts-supplements";
import { GUM_POSTS } from "./posts-gums";
import { ENAMEL_POSTS } from "./posts-enamel";
import { BREATH_POSTS } from "./posts-breath";
import { DAILY_CARE_POSTS } from "./posts-daily-care";

const PUBLISH_ORDER: string[] = [
  // Phase 1
  S.t22, S.t23, S.t24, S.t25, S.t21,
  // Phase 2
  S.t1, S.t10, S.t11, S.t16, S.t19,
  // Phase 3
  S.t2, S.t3, S.t4, S.t5, S.t6, S.t7, S.t8, S.t9,
  S.t12, S.t13, S.t14, S.t15, S.t17, S.t18, S.t20,
];

const PUBLISH_START = Date.parse("2026-12-21T12:00:00Z");
const STEP_MS = 10 * 60 * 1000;

const ALL: DraftPost[] = [
  ...SUPPLEMENT_POSTS,
  ...GUM_POSTS,
  ...ENAMEL_POSTS,
  ...BREATH_POSTS,
  ...DAILY_CARE_POSTS,
];

const bySlug = new Map(ALL.map((p) => [p.slug, p]));

export const DENTAL_POSTS: StaticBlogPost[] = PUBLISH_ORDER.map((slug, i) => {
  const draft = bySlug.get(slug);
  if (!draft) throw new Error(`Dental post missing: ${slug}`);
  return {
    ...draft,
    published_at: new Date(PUBLISH_START - i * STEP_MS).toISOString(),
  };
});

/** Topic clusters for the blog-index hub, in display order. */
export const DENTAL_CLUSTERS: { name: string; blurb: string; slugs: string[] }[] = [
  {
    name: "Oral Supplements",
    blurb: "Probiotic strains, xylitol and how supplements are regulated.",
    slugs: [S.t22, S.t25, S.t21, S.t23, S.t24],
  },
  {
    name: "Gum Health",
    blurb: "Bleeding, swelling, recession and the line between gingivitis and periodontitis.",
    slugs: [S.t1, S.t4, S.t2, S.t5, S.t3],
  },
  {
    name: "Enamel & Teeth",
    blurb: "Remineralization, sensitivity and choosing a toothpaste.",
    slugs: [S.t10, S.t6, S.t7, S.t8, S.t9],
  },
  {
    name: "Bad Breath",
    blurb: "Find the real source of odor — tongue, gums or dry mouth.",
    slugs: [S.t11, S.t13, S.t12, S.t15, S.t14],
  },
  {
    name: "Daily Oral Care",
    blurb: "Brushing, flossing and the tools that make it easier.",
    slugs: [S.t16, S.t17, S.t19, S.t18, S.t20],
  },
];
