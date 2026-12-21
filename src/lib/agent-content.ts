/**
 * Machine-readable views of the site for AI agents:
 *   - /llms.txt                       (llmsTxt)
 *   - the homepage as Markdown        (homeMarkdown, served on Accept: text/markdown)
 *   - the MCP server at /api/mcp      (listReviews / getReview)
 *
 * Everything is generated from the same sources the pages use (PRODUCT_CATALOG,
 * the product locale JSON, CONTACT_EMAIL) so it can't drift from the site.
 * Server-only: it imports the full product copy.
 */

import enProducts from "@/locales/product.json";
import esProducts from "@/locales/es/product.json";
import { CONTACT_EMAIL } from "@/lib/links";
import { SITE_ORIGIN } from "@/lib/seo";
import { LINK_BASE } from "@/lib/links";
import {
  PRODUCT_CATALOG,
  getCategoryLabel,
  getCategoryUrl,
  getProductInternalUrl,
  type ProductCategory,
} from "@/lib/products-catalog";

export const SITE_NAME = "SuppleLogic";
export const SITE_SUMMARY =
  "Independent, research-driven reviews of weight loss, dental health and dietary supplements: ingredients, claimed benefits, side effects, pricing and user experiences. SuppleLogic does not sell supplements; it may earn an affiliate commission on purchases made through its links.";

export const CATEGORY_ORDER: ProductCategory[] = [
  "weight-loss-supplements",
  "dental-health-supplements",
  "dietary-supplements",
];

type ProductCopy = {
  name?: string;
  price?: number;
  originalPrice?: number;
  supply?: string;
  rating?: number;
  reviews?: number;
  description?: string;
};

export type ReviewSummary = {
  slug: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  url: string;
  rating?: number;
  reviewCount?: number;
  priceUsd?: number;
  supply?: string;
};

export type ReviewDetail = ReviewSummary & { summary?: string };

const abs = (path: string) => `${SITE_ORIGIN}${path}`;

function productCopy(slug: string, locale: string): ProductCopy | undefined {
  const source = (locale === "es" ? esProducts : enProducts) as {
    products?: Record<string, ProductCopy>;
  };
  return source.products?.[slug];
}

/** First ~2 sentences of a long description, for compact answers. */
function shortSummary(text?: string, max = 320): string | undefined {
  if (!text) return undefined;
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const end = cut.lastIndexOf(". ");
  return end > 80 ? cut.slice(0, end + 1) : `${cut.trimEnd()}…`;
}

function toSummary(slug: string, locale = "en"): ReviewSummary | undefined {
  const entry = PRODUCT_CATALOG.find((p) => p.slug === slug);
  if (!entry) return undefined;
  const copy = productCopy(slug, locale);
  return {
    slug: entry.slug,
    name: entry.displayName,
    category: entry.category,
    categoryLabel: getCategoryLabel(entry.category),
    url: abs(getProductInternalUrl(entry)),
    rating: copy?.rating,
    reviewCount: copy?.reviews,
    priceUsd: copy?.price,
    supply: copy?.supply,
  };
}

export function listReviews(opts: { category?: string; query?: string } = {}): ReviewSummary[] {
  const q = opts.query?.trim().toLowerCase();
  return PRODUCT_CATALOG.filter((p) => !opts.category || p.category === opts.category)
    .filter(
      (p) =>
        !q ||
        [p.slug, p.displayName, ...p.aliases, getCategoryLabel(p.category)].some((s) =>
          s.toLowerCase().includes(q)
        )
    )
    .map((p) => toSummary(p.slug)!)
    .filter(Boolean);
}

export function getReview(slug: string, locale = "en"): ReviewDetail | undefined {
  const s = toSummary(slug, locale);
  if (!s) return undefined;
  return { ...s, summary: shortSummary(productCopy(slug, locale)?.description) };
}

function keyPages(): { title: string; path: string; note: string }[] {
  return [
    { title: "Home", path: LINK_BASE, note: "Featured supplements and categories" },
    { title: "All reviews", path: `${LINK_BASE}/reviews`, note: "Every supplement review" },
    { title: "Blog", path: `${LINK_BASE}/blog`, note: "Guides and articles on supplements and health" },
    { title: "About", path: `${LINK_BASE}/about`, note: "Who we are, how we review, FAQ" },
    { title: "Contact", path: `${LINK_BASE}/contact`, note: `Email ${CONTACT_EMAIL}` },
    { title: "Terms of Service", path: `${LINK_BASE}/terms`, note: "Terms of use" },
    { title: "Privacy Policy", path: `${LINK_BASE}/privacy`, note: "How we handle data" },
  ];
}

function reviewLines(): string[] {
  const lines: string[] = [];
  for (const cat of CATEGORY_ORDER) {
    lines.push("", `## ${getCategoryLabel(cat)} reviews`, "");
    lines.push(`- [${getCategoryLabel(cat)} supplements](${abs(getCategoryUrl(cat))}): category overview`);
    for (const r of listReviews({ category: cat })) {
      const bits = [r.rating ? `rated ${r.rating}/5` : "", r.priceUsd ? `from $${r.priceUsd}` : ""]
        .filter(Boolean)
        .join(", ");
      lines.push(`- [${r.name} review](${r.url})${bits ? `: ${bits}` : ""}`);
    }
  }
  return lines;
}

export function llmsTxt(): string {
  return [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_SUMMARY}`,
    "",
    "Pages exist per market and language as /{country}/{language}/… (for example /us/en/ or /mx/es/). The links below use the US English versions.",
    "",
    "## Key pages",
    "",
    ...keyPages().map((p) => `- [${p.title}](${abs(p.path)}): ${p.note}`),
    ...reviewLines(),
    "",
    "## For agents",
    "",
    `- [MCP server](${SITE_ORIGIN}/api/mcp): read-only tools to list and look up supplement reviews (Streamable HTTP, JSON-RPC)`,
    `- [MCP server card](${SITE_ORIGIN}/.well-known/mcp/server-card.json)`,
    `- Request any homepage with \`Accept: text/markdown\` to get this content as Markdown.`,
    "",
    "## Contact",
    "",
    `- Email: [${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL})`,
    "",
  ].join("\n");
}

export function homeMarkdown(country: string, locale: string): string {
  const base = `/${country}/${locale}`;
  return [
    `# ${SITE_NAME}: Honest Supplement Reviews`,
    "",
    SITE_SUMMARY,
    "",
    `Canonical page: ${abs(base)}`,
    "",
    "## How we review",
    "",
    "- Ingredient quality: are they effective and safe?",
    "- Scientific evidence: is there real research behind the claims?",
    "- Benefits vs. promises: do results match the marketing?",
    "- Side effects and safety: who should avoid the product?",
    "- Value for money: is the price justified?",
    "",
    "## Pages",
    "",
    ...keyPages().map((p) => `- [${p.title}](${abs(p.path)}): ${p.note}`),
    ...reviewLines(),
    "",
    "## Disclaimer",
    "",
    "SuppleLogic provides informational content only, not medical advice. Consult a healthcare professional before starting any supplement.",
    "",
    "## Contact",
    "",
    `Email [${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL}).`,
    "",
  ].join("\n");
}
