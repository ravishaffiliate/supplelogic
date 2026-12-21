/**
 * JSON-LD structured-data builders.
 *
 * The blog post page already ships BlogPosting structured data; this centralizes
 * the same approach for the rest of the site so Google gets explicit
 * Organization / WebSite / Product / Breadcrumb / FAQ signals. Richer,
 * machine-readable context is one of the levers that helps pages stuck in
 * "Crawled - currently not indexed" earn a place in the index.
 *
 * Every URL is built per-country/locale from SITE_ORIGIN so it matches the
 * page's own canonical (see src/lib/seo.ts) — never the /us/en navigation base
 * used for clickable links (see src/lib/links.ts).
 */

import { SITE_ORIGIN } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/links";

const ORG_NAME = "SuppleLogic";
const ORG_LOGO = `${SITE_ORIGIN}/favicon-180x180.png`;

/** Absolute URL from a leading-slash, origin-less path ("/us/en/about"). */
function abs(path: string): string {
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_ORIGIN}/#organization`,
    name: ORG_NAME,
    url: SITE_ORIGIN,
    logo: ORG_LOGO,
    description:
      "Independent, research-driven reviews of weight loss, dental health and dietary supplements.",
    email: CONTACT_EMAIL,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: CONTACT_EMAIL,
      url: `${SITE_ORIGIN}/us/en/contact`,
      availableLanguage: ["English", "Spanish"],
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: ORG_NAME,
    url: SITE_ORIGIN,
    publisher: { "@id": `${SITE_ORIGIN}/#organization` },
  };
}

export type Breadcrumb = { name: string; path: string };

export function breadcrumbSchema(items: Breadcrumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function productSchema(opts: {
  name: string;
  description?: string;
  image?: string;
  path: string;
  ratingValue?: number;
  reviewCount?: number;
  price?: number | string;
  priceCurrency?: string;
}) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: opts.name,
    url: abs(opts.path),
    brand: { "@type": "Brand", name: opts.name },
  };
  if (opts.description) schema.description = opts.description;
  if (opts.image) schema.image = opts.image;
  // Offer is only emitted when there is an actual price, so we never ship an
  // empty/zero Offer that Search Console would flag.
  if (opts.price !== undefined && opts.price !== null && opts.price !== "") {
    schema.offers = {
      "@type": "Offer",
      price: opts.price,
      priceCurrency: opts.priceCurrency ?? "USD",
      availability: "https://schema.org/InStock",
      url: abs(opts.path),
    };
  }
  // aggregateRating is only valid with a positive review count — omit otherwise
  // so we never emit invalid markup (which Search Console flags as an error).
  if (opts.ratingValue && opts.reviewCount && opts.reviewCount > 0) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: opts.ratingValue,
      reviewCount: opts.reviewCount,
    };
  }
  return schema;
}

export type FaqItem = { question: string; answer: string };

export function faqPageSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** ItemList of review pages, e.g. the product reviews linked from the homepage. */
export function itemListSchema(name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: abs(item.path),
    })),
  };
}
