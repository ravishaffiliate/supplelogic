// app/[country]/sitemap.xml/route.ts
import {
  STATIC_PAGES,
  BASE_URL,
  CATEGORIES,
  PRODUCT_HIERARCHY,
  LANGUAGES,
  isPrimaryCountry,
} from '@/lib/constants';
import { prisma } from '@/lib/prisma';
import { STATIC_POST_LIST } from '@/lib/static-blog';
import { NextResponse } from 'next/server';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

type Url = { loc: string; lastmod: string; changefreq: string; priority: string };

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ country: string }> }
) {
  const { country } = await params;
  const countryLower = country.toLowerCase();

  // Only primary markets get a sitemap. Non-primary countries still resolve for
  // visitors but are noindex, so they must never appear in any sitemap.
  if (!isPrimaryCountry(countryLower)) {
    return new NextResponse('Not Found', { status: 404 });
  }

  const lastmod = new Date().toISOString().split('T')[0];
  const urls: Url[] = [];

  let blogPosts: { slug: string; published_at: Date | null; created_at: Date }[] = [];
  try {
    // Time-box the DB read: a slow/hung database must degrade to a sitemap
    // without blog URLs, never hang until the platform returns a 504 — which
    // Search Console reports as "Server error (5xx)" for the crawled sitemap.
    // Mirrors the guard on the blog pages.
    blogPosts = await Promise.race([
      prisma.post.findMany({
        select: { slug: true, published_at: true, created_at: true },
        orderBy: [{ published_at: 'desc' }, { created_at: 'desc' }],
      }),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('sitemap post fetch timed out after 8s')), 8000)
      ),
    ]);
  } catch (err) {
    console.error('[sitemap] post fetch failed:', err);
    blogPosts = [];
  }

  // Repository-hosted posts (src/content/blog) are always listed, even when the
  // DB is down; a DB post with the same slug is dropped in their favour.
  const staticSlugs = new Set(STATIC_POST_LIST.map((p) => p.slug));
  blogPosts = [
    ...STATIC_POST_LIST.map((p) => ({
      slug: p.slug,
      published_at: p.published_at ? new Date(p.published_at) : null,
      created_at: new Date(p.created_at),
    })),
    ...blogPosts.filter((p) => !staticSlugs.has(p.slug)),
  ];

  for (const locale of LANGUAGES) {
    // Static top-level pages (home + about/privacy/reviews/terms)
    for (const page of STATIC_PAGES) {
      const loc =
        page === ''
          ? `${BASE_URL}/${countryLower}/${locale}`
          : `${BASE_URL}/${countryLower}/${locale}/${page}`;
      urls.push({
        loc,
        lastmod,
        changefreq: page === '' ? 'daily' : 'weekly',
        priority: page === '' ? '1.0' : '0.7',
      });
    }

    // Category pages
    for (const category of CATEGORIES) {
      urls.push({
        loc: `${BASE_URL}/${countryLower}/${locale}/${category}`,
        lastmod,
        changefreq: 'weekly',
        priority: '0.8',
      });
    }

    // Product detail pages
    for (const [category, products] of Object.entries(PRODUCT_HIERARCHY)) {
      for (const product of products) {
        urls.push({
          loc: `${BASE_URL}/${countryLower}/${locale}/${category}/${product}`,
          lastmod,
          changefreq: 'weekly',
          priority: '0.9',
        });
      }
    }

    // Blog index
    urls.push({
      loc: `${BASE_URL}/${countryLower}/${locale}/blog`,
      lastmod,
      changefreq: 'daily',
      priority: '0.8',
    });

    // Blog post pages (auto-pulled from DB)
    for (const post of blogPosts) {
      const postDate = post.published_at ?? post.created_at;
      urls.push({
        loc: `${BASE_URL}/${countryLower}/${locale}/blog/${post.slug}`,
        lastmod: postDate.toISOString().split('T')[0],
        changefreq: 'weekly',
        priority: '0.7',
      });
    }
  }

  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map(
        (u) =>
          `  <url>\n` +
          `    <loc>${escapeXml(u.loc)}</loc>\n` +
          `    <lastmod>${u.lastmod}</lastmod>\n` +
          `    <changefreq>${u.changefreq}</changefreq>\n` +
          `    <priority>${u.priority}</priority>\n` +
          `  </url>`
      )
      .join('\n') +
    `\n</urlset>\n`;

  return new NextResponse(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}

export const dynamic = 'force-dynamic';
