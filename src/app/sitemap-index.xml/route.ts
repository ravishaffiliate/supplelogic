// app/sitemap-index.xml/route.ts
import { BASE_URL, PRIMARY_COUNTRIES } from '@/lib/constants';
import { NextResponse } from 'next/server';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const lastmod = new Date().toISOString().split('T')[0];

  // Only advertise the markets we actually target. Listing all 250 countries
  // diluted crawl budget across ~12k near-duplicate URLs (the "Discovered/
  // Crawled - currently not indexed" reports); the rest stay noindex.
  const sitemaps = PRIMARY_COUNTRIES.map((country: string) => ({
    loc: `${BASE_URL}/${country.toLowerCase()}/sitemap.xml`,
    lastmod,
  }));

  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    sitemaps
      .map(
        (s) =>
          `  <sitemap>\n` +
          `    <loc>${escapeXml(s.loc)}</loc>\n` +
          `    <lastmod>${s.lastmod}</lastmod>\n` +
          `  </sitemap>`
      )
      .join('\n') +
    `\n</sitemapindex>\n`;

  return new NextResponse(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}

// Sitemap index only changes when the COUNTRIES list changes — cache
// aggressively at the framework layer instead of forcing every request.
export const revalidate = 86400; // 24h
