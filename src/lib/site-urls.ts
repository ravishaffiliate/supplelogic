/**
 * Single source of truth for all canonical URLs on the site. Used by:
 *   - Sitemaps (per-country)
 *   - IndexNow submissions
 *   - Any internal tooling that needs the full URL graph
 */

import { cache } from "react";
import { unstable_cache } from "next/cache";
import {
  BASE_URL,
  CATEGORIES,
  PRIMARY_COUNTRIES,
  LANGUAGES,
  PRODUCT_HIERARCHY,
  STATIC_PAGES,
} from "@/lib/constants";

// Sitemaps and IndexNow only cover the markets we target for indexing. Any
// other country still resolves for visitors but is served noindex, so there's
// no point advertising it or pinging IndexNow about it.
const COUNTRIES = PRIMARY_COUNTRIES;
import { prisma } from "@/lib/prisma";
import { STATIC_POST_SLUGS } from "@/lib/static-blog";

const root = BASE_URL.replace(/\/$/, "");

export type UrlScope =
  | "all"
  | "static"
  | "categories"
  | "products"
  | "blog"
  | "blog-posts"
  | "blog-index";

// React `cache()` memoizes within a single request — multiple callers
// (sitemap + indexnow + diagnostics) share one allocation of the 10k+ URL
// arrays. Cheap and bounded; the arrays are GC'd at end of request.
export const getStaticUrls = cache((): string[] => {
  const urls: string[] = [];
  for (const country of COUNTRIES) {
    for (const locale of LANGUAGES) {
      for (const page of STATIC_PAGES) {
        const path =
          page === ""
            ? `/${country}/${locale}`
            : `/${country}/${locale}/${page}`;
        urls.push(`${root}${path}`);
      }
    }
  }
  return urls;
});

export const getCategoryUrls = cache((): string[] => {
  const urls: string[] = [];
  for (const country of COUNTRIES) {
    for (const locale of LANGUAGES) {
      for (const category of CATEGORIES) {
        urls.push(`${root}/${country}/${locale}/${category}`);
      }
    }
  }
  return urls;
});

export const getProductUrls = cache((): string[] => {
  const urls: string[] = [];
  for (const country of COUNTRIES) {
    for (const locale of LANGUAGES) {
      for (const [category, products] of Object.entries(PRODUCT_HIERARCHY)) {
        for (const product of products) {
          urls.push(`${root}/${country}/${locale}/${category}/${product}`);
        }
      }
    }
  }
  return urls;
});

export const getBlogIndexUrls = cache((): string[] => {
  const urls: string[] = [];
  for (const country of COUNTRIES) {
    for (const locale of LANGUAGES) {
      urls.push(`${root}/${country}/${locale}/blog`);
    }
  }
  return urls;
});

// DB-backed: keep cross-request cache so sitemap regeneration and indexnow
// submissions don't both pay the Prisma cold-start cost.
export const getBlogPostUrls = unstable_cache(
  async (): Promise<string[]> => {
    let dbSlugs: string[] = [];
    try {
      const posts = await prisma.post.findMany({
        select: { slug: true },
      });
      dbSlugs = posts.map((p) => p.slug);
    } catch (err) {
      // Repository posts must still be submitted when the DB is unreachable.
      console.error("[site-urls] blog post DB query failed:", err);
    }
    const slugs = Array.from(new Set([...STATIC_POST_SLUGS, ...dbSlugs]));
    const urls: string[] = [];
    for (const country of COUNTRIES) {
      for (const locale of LANGUAGES) {
        for (const slug of slugs) {
          urls.push(`${root}/${country}/${locale}/blog/${slug}`);
        }
      }
    }
    return urls;
  },
  ["site-urls:getBlogPostUrls"],
  { revalidate: 300, tags: ["blog"] }
);

export function getBlogPostUrlsForSlug(slug: string): string[] {
  const urls: string[] = [];
  for (const country of COUNTRIES) {
    for (const locale of LANGUAGES) {
      urls.push(`${root}/${country}/${locale}/blog/${slug}`);
    }
  }
  return urls;
}

export async function getUrlsForScope(scope: UrlScope): Promise<string[]> {
  switch (scope) {
    case "static":
      return getStaticUrls();
    case "categories":
      return getCategoryUrls();
    case "products":
      return getProductUrls();
    case "blog-index":
      return getBlogIndexUrls();
    case "blog-posts":
      return await getBlogPostUrls();
    case "blog":
      return [...getBlogIndexUrls(), ...(await getBlogPostUrls())];
    case "all":
    default:
      return [
        ...getStaticUrls(),
        ...getCategoryUrls(),
        ...getProductUrls(),
        ...getBlogIndexUrls(),
        ...(await getBlogPostUrls()),
      ];
  }
}
