/**
 * Single source of truth for products mentioned in blog posts.
 *
 * Blog posts store products in the DB with a free-form `name`. This catalog
 * maps those names back to:
 *   - the canonical site URL (category page + product detail page)
 *   - a local image asset
 *   - the category for the product
 *
 * When a product can't be resolved, the UI renders a graceful placeholder.
 */

import { LINK_BASE } from "@/lib/links";

export type ProductCategory =
  | "weight-loss-supplements"
  | "dental-health-supplements"
  | "dietary-supplements";

export type ProductImage = {
  src: string;
  width: number;
  height: number;
};

export type ProductCatalogEntry = {
  /** URL slug (matches /[country]/[locale]/[category]/[slug] route). */
  slug: string;
  /** Pretty display name. */
  displayName: string;
  /** Category bucket — drives the category URL. */
  category: ProductCategory;
  /** Alternate spellings / brand variations the DB might contain. */
  aliases: string[];
  /** Local image, or null if no asset exists yet. */
  image: ProductImage | null;
};

const CATEGORY_LABELS: Record<ProductCategory, string> = {
  "weight-loss-supplements": "Weight Loss",
  "dental-health-supplements": "Dental Health",
  "dietary-supplements": "Dietary Supplements",
};

export const PRODUCT_CATALOG: ProductCatalogEntry[] = [
  // ─── weight-loss-supplements ─────────────────────────────────────
  {
    slug: "metolyn",
    displayName: "Mitolyn",
    category: "weight-loss-supplements",
    aliases: ["mitolyn", "mitolyn energy complex", "mitolyn pills"],
    image: {
      src: "/images/mitolyn-bottle.webp",
      width: 800,
      height: 800,
    },
  },
  {
    slug: "leanbiome",
    displayName: "LeanBiome",
    category: "weight-loss-supplements",
    aliases: ["lean biome", "lean-biome"],
    image: null,
  },
  {
    slug: "sleep-lean",
    displayName: "Sleep Lean",
    category: "weight-loss-supplements",
    aliases: ["sleeplean", "sleep-lean"],
    image: null,
  },
  {
    slug: "bellyflush",
    displayName: "BellyFlush",
    category: "weight-loss-supplements",
    aliases: ["belly flush", "belly-flush"],
    image: null,
  },
  {
    slug: "citrusburn",
    displayName: "CitrusBurn",
    category: "weight-loss-supplements",
    aliases: ["citrus burn", "citrus-burn"],
    image: {
      src: "/assets/citrusburn/citrusburn.webp",
      width: 800,
      height: 800,
    },
  },

  // ─── dental-health-supplements ───────────────────────────────────
  {
    slug: "prodentim",
    displayName: "ProDentim",
    category: "dental-health-supplements",
    aliases: ["pro dentim", "pro-dentim", "prodentim probiotic"],
    image: {
      src: "/assets/Prodentim/prodentim-supplement.webp",
      width: 800,
      height: 800,
    },
  },
  {
    slug: "dentolyn",
    displayName: "Dentolyn",
    category: "dental-health-supplements",
    aliases: [],
    image: {
      src: "/assets/Dentolyn/dentolyn.png",
      width: 800,
      height: 800,
    },
  },
  {
    slug: "dentalprime",
    displayName: "DentalPrime",
    category: "dental-health-supplements",
    aliases: ["dental prime", "dental-prime"],
    image: {
      src: "/assets/dentalprime/dentalprime.webp",
      width: 800,
      height: 800,
    },
  },
  {
    slug: "provadent",
    displayName: "ProvaDent",
    category: "dental-health-supplements",
    aliases: ["prova dent", "prova-dent"],
    image: {
      src: "/assets/provadent/Provadent.webp",
      width: 800,
      height: 800,
    },
  },

  // ─── dietary-supplements ─────────────────────────────────────────
  {
    slug: "pineal-xt",
    displayName: "Pineal XT",
    category: "dietary-supplements",
    aliases: ["pinealxt", "pineal x t", "pineal-x-t"],
    image: null,
  },
  {
    slug: "prostavive",
    displayName: "ProstaVive",
    category: "dietary-supplements",
    aliases: ["prosta vive", "prosta-vive"],
    image: null,
  },
  {
    slug: "glucoberry",
    displayName: "GlucoBerry",
    category: "dietary-supplements",
    aliases: ["gluco berry", "gluco-berry"],
    image: null,
  },
  {
    slug: "joint-genesis",
    displayName: "Joint Genesis",
    category: "dietary-supplements",
    aliases: ["jointgenesis"],
    image: null,
  },
  {
    slug: "sugar-defender",
    displayName: "Sugar Defender",
    category: "dietary-supplements",
    aliases: ["sugardefender"],
    image: null,
  },
  {
    slug: "zencortex",
    displayName: "ZenCortex",
    category: "dietary-supplements",
    aliases: ["zen cortex", "zen-cortex"],
    image: null,
  },
];

function normalize(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/**
 * Resolve a free-form product name (as stored in the blog DB) to a catalog
 * entry. Tries, in order:
 *   1. exact match against slug, displayName, aliases
 *   2. substring match — if the input contains the catalog slug or alias
 *
 * Returns undefined when no entry matches.
 */
export function findProductByName(
  name: string | null | undefined
): ProductCatalogEntry | undefined {
  if (!name) return undefined;
  const norm = normalize(name);
  if (!norm) return undefined;

  // 1. Exact match on any known identifier.
  for (const p of PRODUCT_CATALOG) {
    const candidates = [p.slug, p.displayName, ...p.aliases].map(normalize);
    if (candidates.includes(norm)) return p;
  }

  // 2. Substring fallback — input contains a known identifier.
  // Sort by descending length so "leanbiome" beats "lean".
  const indexed = PRODUCT_CATALOG.flatMap((p) =>
    [p.slug, p.displayName, ...p.aliases].map((id) => ({
      key: normalize(id),
      entry: p,
    }))
  )
    .filter((x) => x.key.length >= 4) // avoid too-loose matches
    .sort((a, b) => b.key.length - a.key.length);

  for (const { key, entry } of indexed) {
    if (norm.includes(key)) return entry;
  }
  return undefined;
}

// Internal nav links are pinned to the US/EN market on every country, so the
// country/locale args are intentionally ignored (kept for call-site compat).
export function getProductInternalUrl(
  entry: ProductCatalogEntry,
  _country?: string,
  _locale?: string
): string {
  return `${LINK_BASE}/${entry.category}/${entry.slug}`;
}

export function getCategoryUrl(
  category: ProductCategory,
  _country?: string,
  _locale?: string
): string {
  return `${LINK_BASE}/${category}`;
}

export function getCategoryLabel(category: ProductCategory): string {
  return CATEGORY_LABELS[category];
}

/**
 * Deterministic accent gradient for a product — used by the placeholder card
 * when no image is available so the UI still looks intentional.
 */
const ACCENT_PALETTE = [
  "from-emerald-100 via-emerald-50 to-stone-50",
  "from-amber-100 via-amber-50 to-stone-50",
  "from-sky-100 via-sky-50 to-stone-50",
  "from-rose-100 via-rose-50 to-stone-50",
  "from-violet-100 via-violet-50 to-stone-50",
];

export function getProductAccent(name: string): string {
  const key = normalize(name);
  let hash = 0;
  for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  return ACCENT_PALETTE[hash % ACCENT_PALETTE.length];
}
