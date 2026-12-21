/**
 * Shape of an editorial blog post that lives in the repository instead of the
 * database. These posts are merged with the DB posts by src/lib/blog.ts, so
 * they appear on the blog index, post pages, related posts and sitemaps.
 */

/** Catalog slugs of the dental-health products (see src/lib/products-catalog.ts). */
export type DentalProductSlug = "prodentim" | "dentolyn" | "dentalprime" | "provadent";

export type StaticFaq = { question: string; answer: string };

export type StaticSection = {
  heading: string;
  /** Trusted, hand-written HTML. Blog links may be written as /blog/<slug>. */
  html: string;
};

export type StaticBlogPost = {
  slug: string;
  title: string;
  meta_description: string;
  /** ISO timestamp. Newer posts sort first on the blog index. */
  published_at: string;
  categories: string[];
  keywords: string[];
  /** Describes the cover image to produce later; no image file yet. */
  featured_image_prompt: string;
  sections: StaticSection[];
  faqs: StaticFaq[];
  internal_links: { anchor_text: string; target_slug: string }[];
  /** Dental products featured in the "Products mentioned" block. */
  products: DentalProductSlug[];
};
