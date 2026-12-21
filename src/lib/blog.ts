import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import {
  STATIC_POST_LIST,
  STATIC_POST_SLUGS,
  getStaticPost,
  isStaticPostSlug,
} from "@/lib/static-blog";

// Cross-request cache so multiple components rendering the same blog data
// (e.g. blog index page + related-posts on a post page) hit the DB once
// per revalidate window instead of once per render.
const BLOG_CACHE_TAG = "blog";
const CACHE_REVALIDATE_SECONDS = 60;

export type BlogImage = {
  id: number;
  prompt: string;
  alt_text: string;
  url: string;
};

export type BlogProduct = {
  id: number;
  name: string;
  price: string | null;
  url: string | null;
  description: string | null;
};

export type BlogInternalLink = {
  anchor_text: string;
  target_slug: string;
};

export type BlogSection = {
  id: number;
  heading: string;
  content_html: string;
  order_index: number;
  images: BlogImage[];
};

export type BlogListItem = {
  id: number;
  title: string;
  slug: string;
  meta_description: string;
  reading_time: string;
  created_at: string;
  published_at: string | null;
  featured_image_prompt: string;
  cover_image: { url: string; alt: string } | null;
  categories: string[];
  keywords: string[];
};

export type BlogFaq = { question: string; answer: string };

export type BlogPostFull = BlogListItem & {
  sections: BlogSection[];
  products: BlogProduct[];
  internal_links: BlogInternalLink[];
  images: BlogImage[];
  /** Only repository-hosted posts carry FAQs (rendered with FAQPage schema). */
  faqs?: BlogFaq[];
};

// Show all posts regardless of status. The automation pipeline currently
// writes posts as `draft` and the user wants them visible on the site.
const PUBLISHED_FILTER = {};

function deriveImageUrl(prompt: string): string {
  if (!prompt) return "";
  const trimmed = prompt.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return "";
}

function mapImage(img: { id: number; prompt: string; alt_text: string }): BlogImage {
  return {
    id: img.id,
    prompt: img.prompt,
    alt_text: img.alt_text,
    url: deriveImageUrl(img.prompt),
  };
}

function toListItem(p: {
  id: number;
  title: string;
  slug: string;
  meta_description: string;
  reading_time: string;
  created_at: Date;
  published_at: Date | null;
  featured_image_prompt: string;
  categories: { name: string }[];
  keywords: { keyword: string }[];
  images: { id: number; prompt: string; alt_text: string }[];
}): BlogListItem {
  const cover = p.images[0];
  return {
    id: p.id,
    title: p.title,
    slug: p.slug,
    meta_description: p.meta_description,
    reading_time: p.reading_time,
    created_at: p.created_at.toISOString(),
    published_at: p.published_at ? p.published_at.toISOString() : null,
    featured_image_prompt: p.featured_image_prompt,
    cover_image: cover
      ? { url: deriveImageUrl(cover.prompt), alt: cover.alt_text }
      : null,
    categories: p.categories.map((c) => c.name),
    keywords: p.keywords.map((k) => k.keyword),
  };
}

const dbGetAllPosts = unstable_cache(
  async (): Promise<BlogListItem[]> => {
    const posts = await prisma.post.findMany({
      where: PUBLISHED_FILTER,
      orderBy: [{ published_at: "desc" }, { created_at: "desc" }],
      include: {
        categories: true,
        keywords: true,
        images: { take: 1, orderBy: { id: "asc" } },
      },
    });
    return posts.map(toListItem);
  },
  ["blog:getAllPosts"],
  { revalidate: CACHE_REVALIDATE_SECONDS, tags: [BLOG_CACHE_TAG] }
);

const dbGetPublishedSlugs = unstable_cache(
  async (): Promise<string[]> => {
    const posts = await prisma.post.findMany({
      where: PUBLISHED_FILTER,
      select: { slug: true },
    });
    return posts.map((p) => p.slug);
  },
  ["blog:getPublishedSlugs"],
  { revalidate: CACHE_REVALIDATE_SECONDS, tags: [BLOG_CACHE_TAG] }
);

const dbGetPostBySlug = unstable_cache(
  async (slug: string): Promise<BlogPostFull | null> => {
    const post = await prisma.post.findFirst({
      where: { slug, ...PUBLISHED_FILTER },
      include: {
        categories: true,
        keywords: true,
        products: true,
        internal_links: true,
        images: { orderBy: { id: "asc" } },
        sections: {
          orderBy: { order_index: "asc" },
          include: { images: { orderBy: { id: "asc" } } },
        },
      },
    });

    if (!post) return null;

    const base = toListItem(post);

    return {
      ...base,
      images: post.images.map(mapImage),
      sections: post.sections.map((s) => ({
        id: s.id,
        heading: s.heading,
        content_html: s.content_html,
        order_index: s.order_index,
        images: s.images.map(mapImage),
      })),
      products: post.products.map((pr) => ({
        id: pr.id,
        name: pr.name,
        price: pr.price,
        url: pr.url,
        description: pr.description,
      })),
      internal_links: post.internal_links.map((l) => ({
        anchor_text: l.anchor_text,
        target_slug: l.target_slug,
      })),
    };
  },
  ["blog:getPostBySlug"],
  { revalidate: CACHE_REVALIDATE_SECONDS, tags: [BLOG_CACHE_TAG] }
);

const dbGetRelatedPosts = unstable_cache(
  async (
    slug: string,
    categories: string[],
    take = 3
  ): Promise<BlogListItem[]> => {
    const posts = await prisma.post.findMany({
      where: {
        ...PUBLISHED_FILTER,
        slug: { not: slug },
        ...(categories.length
          ? { categories: { some: { name: { in: categories } } } }
          : {}),
      },
      orderBy: [{ published_at: "desc" }, { created_at: "desc" }],
      take,
      include: {
        categories: true,
        keywords: true,
        images: { take: 1, orderBy: { id: "asc" } },
      },
    });
    return posts.map(toListItem);
  },
  ["blog:getRelatedPosts"],
  { revalidate: CACHE_REVALIDATE_SECONDS, tags: [BLOG_CACHE_TAG] }
);

// ─── Public API: repository posts merged with DB posts ──────────────────────
//
// Repository posts (src/content/blog) never depend on the database, so the DB
// part is time-boxed and any failure degrades to "static posts only" instead
// of an empty blog. A DB post whose slug matches a repository post is hidden:
// the repository version wins.

const DB_TIMEOUT_MS = 6000;

async function safeDb<T>(promise: Promise<T>, fallback: T, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(
          () => reject(new Error(`${label} timed out after ${DB_TIMEOUT_MS}ms`)),
          DB_TIMEOUT_MS
        );
      }),
    ]);
  } catch (err) {
    console.error(`[blog] ${label} failed:`, err);
    return fallback;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function sortByDate(posts: BlogListItem[]): BlogListItem[] {
  const t = (p: BlogListItem) => new Date(p.published_at ?? p.created_at).getTime();
  return [...posts].sort((a, b) => t(b) - t(a));
}

export async function getAllPosts(): Promise<BlogListItem[]> {
  const db = await safeDb(dbGetAllPosts(), [], "getAllPosts");
  return sortByDate([
    ...STATIC_POST_LIST,
    ...db.filter((p) => !isStaticPostSlug(p.slug)),
  ]);
}

export async function getPublishedSlugs(): Promise<string[]> {
  const db = await safeDb(dbGetPublishedSlugs(), [], "getPublishedSlugs");
  return Array.from(new Set([...STATIC_POST_SLUGS, ...db]));
}

export async function getPostBySlug(slug: string): Promise<BlogPostFull | null> {
  const local = getStaticPost(slug);
  if (local) return local;
  return dbGetPostBySlug(slug);
}

export async function getRelatedPosts(
  slug: string,
  categories: string[],
  take = 3
): Promise<BlogListItem[]> {
  const matches = (p: BlogListItem) =>
    p.slug !== slug &&
    (categories.length === 0 || p.categories.some((c) => categories.includes(c)));

  const local = STATIC_POST_LIST.filter(matches);
  if (local.length >= take) {
    // Prefer posts sharing the most categories, then newest.
    const score = (p: BlogListItem) =>
      p.categories.filter((c) => categories.includes(c)).length;
    return [...local]
      .sort((a, b) => score(b) - score(a))
      .slice(0, take);
  }

  const db = await safeDb(
    dbGetRelatedPosts(slug, categories, take),
    [],
    "getRelatedPosts"
  );
  return [...local, ...db.filter((p) => !isStaticPostSlug(p.slug))].slice(0, take);
}
