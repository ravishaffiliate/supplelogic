/**
 * Repository-hosted blog posts (src/content/blog), converted to the same
 * shapes the DB-backed posts use so the blog pages render them unchanged.
 *
 * Static posts get negative ids so they can never collide with DB ids.
 */

import productData from "@/locales/product.json";
import type { BlogListItem, BlogPostFull, BlogProduct } from "@/lib/blog";
import { DENTAL_POSTS } from "@/content/blog/dental";
import type { DentalProductSlug, StaticBlogPost } from "@/content/blog/types";

type ProductJson = { name?: string; affiliateUrl?: string };
const PRODUCTS = (productData as { products: Record<string, ProductJson> }).products;

// Short, compliant summaries shown on the product cards inside articles.
const DENTAL_PRODUCT_BLURBS: Record<DentalProductSlug, string> = {
  prodentim:
    "Chewable oral probiotic with Lactobacillus paracasei and L. reuteri plus inulin — dissolved in the mouth, the delivery format that matters for oral strains.",
  dentolyn:
    "Oral-care supplement positioned around gum comfort and fresher breath. Read our review for the label details before you buy.",
  dentalprime:
    "Gum-and-teeth support formula combining probiotic blends with antioxidants and oral nutrients.",
  provadent:
    "Oral microbiome supplement pairing oral probiotics with minerals and vitamins aimed at gum and enamel support.",
};

function readingTime(post: StaticBlogPost): string {
  const text = post.sections
    .map((s) => s.heading + " " + s.html.replace(/<[^>]+>/g, " "))
    .concat(post.faqs.map((f) => f.question + " " + f.answer))
    .join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return `${Math.max(3, Math.round(words / 220))} min read`;
}

function toProduct(slug: DentalProductSlug, i: number, postId: number): BlogProduct {
  const json = PRODUCTS[slug] ?? {};
  return {
    id: postId * 100 - i,
    name: json.name ?? slug,
    price: null,
    url: json.affiliateUrl ?? null,
    description: DENTAL_PRODUCT_BLURBS[slug],
  };
}

function toFull(post: StaticBlogPost, index: number): BlogPostFull {
  const id = -(index + 1);
  return {
    id,
    title: post.title,
    slug: post.slug,
    meta_description: post.meta_description,
    reading_time: readingTime(post),
    created_at: post.published_at,
    published_at: post.published_at,
    featured_image_prompt: post.featured_image_prompt,
    cover_image: null,
    categories: post.categories,
    keywords: post.keywords,
    images: [],
    sections: post.sections.map((s, i) => ({
      id: id * 1000 - i,
      heading: s.heading,
      content_html: s.html,
      order_index: i,
      images: [],
    })),
    products: post.products.map((p, i) => toProduct(p, i, id)),
    internal_links: post.internal_links,
    faqs: post.faqs,
  };
}

const STATIC_FULL: BlogPostFull[] = DENTAL_POSTS.map(toFull);
const BY_SLUG = new Map(STATIC_FULL.map((p) => [p.slug, p]));

function toListItem(p: BlogPostFull): BlogListItem {
  return {
    id: p.id,
    title: p.title,
    slug: p.slug,
    meta_description: p.meta_description,
    reading_time: p.reading_time,
    created_at: p.created_at,
    published_at: p.published_at,
    featured_image_prompt: p.featured_image_prompt,
    cover_image: p.cover_image,
    categories: p.categories,
    keywords: p.keywords,
  };
}

export const STATIC_POST_LIST: BlogListItem[] = STATIC_FULL.map(toListItem);

export const STATIC_POST_SLUGS: string[] = STATIC_FULL.map((p) => p.slug);

export function getStaticPost(slug: string): BlogPostFull | null {
  return BY_SLUG.get(slug) ?? null;
}

export function isStaticPostSlug(slug: string): boolean {
  return BY_SLUG.has(slug);
}
