/**
 * Shared SEO helpers so every page agrees on:
 *   - the canonical host (always www — matches BASE_URL, the sitemaps and IndexNow)
 *   - which markets are indexable (PRIMARY_COUNTRIES) vs. served noindex
 *   - a consistent, primary-only hreflang cluster
 *
 * Getting any of these wrong is what produced the GSC "Alternative page with
 * proper canonical tag", "Duplicate, Google chose different canonical" and
 * "Crawled - currently not indexed" reports, so they live in one place now.
 */

import type { Metadata } from "next";
import { BASE_URL, LANGUAGES, PRIMARY_COUNTRIES, isPrimaryCountry } from "@/lib/constants";

// e.g. "https://www.supplelogic.com" (no trailing slash). Use this for every
// metadataBase / openGraph.url so canonicals never disagree with the sitemap.
export const SITE_ORIGIN = BASE_URL.replace(/\/$/, "");

export const X_DEFAULT_COUNTRY = "us";
export const X_DEFAULT_LOCALE = "en";

/**
 * index,follow for the markets we target; noindex,follow everywhere else.
 * `follow` is kept so link equity still flows through the page.
 */
export function robotsFor(country?: string | null): Metadata["robots"] {
  return isPrimaryCountry(country)
    ? { index: true, follow: true }
    : { index: false, follow: true };
}

/**
 * Build an hreflang alternates map limited to the primary markets.
 * `pathFor(country, locale)` returns the path (leading slash, no origin) for a
 * given market — e.g. (cty, lang) => `/${cty}/${lang}/blog/${slug}`.
 */
export function primaryHreflang(
  pathFor: (country: string, locale: string) => string
): Record<string, string> {
  const langMap: Record<string, string> = {};
  for (const locale of LANGUAGES) {
    for (const country of PRIMARY_COUNTRIES) {
      langMap[`${locale}-${country.toUpperCase()}`] = pathFor(country, locale);
    }
  }
  langMap["x-default"] = pathFor(X_DEFAULT_COUNTRY, X_DEFAULT_LOCALE);
  return langMap;
}
