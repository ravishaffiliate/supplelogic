/**
 * Internal navigation links are pinned to the US/EN market on every country.
 *
 * Whatever country/locale a visitor is on, clickable links to other pages on
 * the site point at `/us/en/...`. This consolidates all internal navigation
 * (and the link equity crawlers follow) onto the US pages.
 *
 * IMPORTANT: this is for clickable <Link>/<a> navigation ONLY. Per-page SEO
 * metadata — canonical, hreflang, openGraph.url — stays per-country (see
 * src/lib/seo.ts). Do not route metadata through these helpers.
 *
 * Kept dependency-free so it is safe to import from client components.
 */

// Public contact address: shown on the contact page, in the footer and in the
// Organization JSON-LD so people and agents can reach us.
export const CONTACT_EMAIL = "contact@supplelogic.com";

export const LINK_COUNTRY = "us";
export const LINK_LOCALE = "en";

/** "/us/en" — prefix for every internal navigation link. */
export const LINK_BASE = `/${LINK_COUNTRY}/${LINK_LOCALE}`;

/**
 * Build an internal link from a known path suffix.
 *   internalHref()              -> "/us/en"
 *   internalHref("blog")        -> "/us/en/blog"
 *   internalHref("/blog/x")     -> "/us/en/blog/x"
 */
export function internalHref(path = ""): string {
  if (!path) return LINK_BASE;
  return `${LINK_BASE}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Normalize a possibly-external, data-driven href (e.g. one stored in the
 * locale JSON) so that *internal* links get the /us/en prefix while external
 * links, anchors and mail/tel links pass through untouched.
 *   "/dietary-supplements" -> "/us/en/dietary-supplements"
 *   "https://clickbank..." -> unchanged
 *   "#section"             -> unchanged
 *   "/us/en/blog"          -> unchanged (already localized)
 */
export function normalizeInternalHref(href?: string | null): string {
  if (!href) return LINK_BASE;
  // Absolute / protocol-relative URLs, anchors, mail/tel → leave alone.
  if (/^([a-z][a-z0-9+.-]*:)?\/\//i.test(href)) return href;
  if (/^(mailto:|tel:|#)/i.test(href)) return href;
  // Not a rooted path (e.g. a bare anchor) → leave alone.
  if (!href.startsWith("/")) return href;
  // Already pointed at the canonical market.
  if (href === LINK_BASE || href.startsWith(`${LINK_BASE}/`)) return href;
  return `${LINK_BASE}${href}`;
}
