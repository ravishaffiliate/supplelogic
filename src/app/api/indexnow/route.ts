/**
 * /api/indexnow
 *
 *   GET  → returns indexing config + URL counts (no auth)
 *   POST → submits URLs to IndexNow (auth required)
 *
 * Authentication
 *   Set INDEXNOW_TOKEN in your environment. Send it as:
 *     Authorization: Bearer <INDEXNOW_TOKEN>
 *   If the env var is not set, POST is refused (fail-closed).
 *
 * Body (POST, all fields optional)
 *   {
 *     "scope": "all" | "static" | "categories" | "products" |
 *              "blog" | "blog-index" | "blog-posts" | "blog-post",
 *     "slug":  string,         // required when scope === "blog-post"
 *     "urls":  string[],       // takes precedence over scope when present
 *     "dryRun": boolean        // skip the actual fetch, just return what would be sent
 *   }
 *
 * Examples
 *   # Submit everything (initial seed)
 *   curl -X POST -H "Authorization: Bearer $TOKEN" \
 *        -H "Content-Type: application/json" \
 *        -d '{"scope":"all"}' \
 *        https://www.supplelogic.com/api/indexnow
 *
 *   # Submit one new blog post (call this from your automation pipeline)
 *   curl -X POST -H "Authorization: Bearer $TOKEN" \
 *        -H "Content-Type: application/json" \
 *        -d '{"scope":"blog-post","slug":"my-new-post"}' \
 *        https://www.supplelogic.com/api/indexnow
 */

import { NextResponse } from "next/server";

import {
  INDEXNOW_HOST,
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
  submitToIndexNow,
} from "@/lib/indexnow";
import {
  getBlogPostUrlsForSlug,
  getCategoryUrls,
  getProductUrls,
  getStaticUrls,
  getBlogIndexUrls,
  getUrlsForScope,
  type UrlScope,
} from "@/lib/site-urls";
import { prisma } from "@/lib/prisma";
import { COUNTRIES, LANGUAGES } from "@/lib/constants";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

function isAuthorized(request: Request): boolean {
  const expected = process.env.INDEXNOW_TOKEN;
  if (!expected) return false;

  const auth = request.headers.get("authorization") ?? "";
  const match = /^Bearer\s+(.+)$/i.exec(auth);
  if (!match) return false;
  return match[1].trim() === expected;
}

export async function GET() {
  const staticUrls = getStaticUrls();
  const categoryUrls = getCategoryUrls();
  const productUrls = getProductUrls();
  const blogIndexUrls = getBlogIndexUrls();

  // Hit the DB directly so we can also surface a sample of slugs for verification.
  // No artificial timeout — the route's maxDuration=60 already bounds this.
  let dbPostCount: number | null = null;
  let sampleSlugs: string[] = [];
  let blogPostUrlsCount: number | null = null;
  let blogPostsError: string | null = null;
  const dbStart = Date.now();
  let dbDurationMs: number | null = null;

  try {
    const slugs = await prisma.post.findMany({
      select: { slug: true },
      orderBy: { id: "desc" },
    });
    dbDurationMs = Date.now() - dbStart;
    dbPostCount = slugs.length;
    sampleSlugs = slugs.slice(0, 5).map((s) => s.slug);
    // Each post becomes one URL per (country, locale) combo.
    blogPostUrlsCount = dbPostCount * COUNTRIES.length * LANGUAGES.length;
  } catch (err) {
    dbDurationMs = Date.now() - dbStart;
    blogPostsError = err instanceof Error ? err.message : "unknown_error";
    console.error("[indexnow] blog post DB query failed:", err);
  }

  const knownTotal =
    staticUrls.length +
    categoryUrls.length +
    productUrls.length +
    blogIndexUrls.length +
    (blogPostUrlsCount ?? 0);

  return NextResponse.json({
    indexnow: {
      key: INDEXNOW_KEY,
      keyLocation: INDEXNOW_KEY_LOCATION,
      host: INDEXNOW_HOST,
      endpoint: "https://api.indexnow.org/IndexNow",
    },
    counts: {
      static: staticUrls.length,
      categories: categoryUrls.length,
      products: productUrls.length,
      blogIndex: blogIndexUrls.length,
      blogPosts: blogPostUrlsCount,
      total: knownTotal,
    },
    db: {
      ok: blogPostsError === null,
      postCount: dbPostCount,
      sampleSlugs,
      queryDurationMs: dbDurationMs,
      error: blogPostsError,
    },
    sitemap: {
      index: `${INDEXNOW_KEY_LOCATION.replace(
        /\/[^/]+\.txt$/,
        ""
      )}/sitemap-index.xml`,
    },
    authConfigured: Boolean(process.env.INDEXNOW_TOKEN),
  });
}

type PostBody = {
  scope?: UrlScope | "blog-post";
  slug?: string;
  urls?: string[];
  dryRun?: boolean;
};

export async function POST(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json(
      {
        error: process.env.INDEXNOW_TOKEN
          ? "Unauthorized — invalid bearer token."
          : "Endpoint disabled — set INDEXNOW_TOKEN in the environment.",
      },
      { status: 401 }
    );
  }

  let body: PostBody = {};
  try {
    const text = await request.text();
    body = text ? (JSON.parse(text) as PostBody) : {};
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  let urls: string[] = [];

  if (Array.isArray(body.urls) && body.urls.length > 0) {
    urls = body.urls;
  } else if (body.scope === "blog-post") {
    if (!body.slug) {
      return NextResponse.json(
        { error: 'scope "blog-post" requires a "slug"' },
        { status: 400 }
      );
    }
    urls = getBlogPostUrlsForSlug(body.slug);
  } else {
    const scope: UrlScope = (body.scope ?? "all") as UrlScope;
    urls = await getUrlsForScope(scope);
  }

  if (urls.length === 0) {
    return NextResponse.json(
      { ok: false, error: "No URLs to submit" },
      { status: 400 }
    );
  }

  if (body.dryRun) {
    return NextResponse.json({
      dryRun: true,
      totalUrls: urls.length,
      sample: urls.slice(0, 10),
    });
  }

  const result = await submitToIndexNow(urls);

  return NextResponse.json(result, { status: result.ok ? 200 : 502 });
}
