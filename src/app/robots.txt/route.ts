import { BASE_URL } from "@/lib/constants";

// Hand-written instead of app/robots.ts: Next's MetadataRoute.Robots can't emit
// a Content-Signal line, which tells crawlers how the content may be used.
const root = BASE_URL.replace(/\/$/, "");

const body = `User-Agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /
Disallow: /api/
Disallow: /_next/
Disallow: /admin/
Allow: /api/mcp

# Major search bots: explicit allow keeps it unambiguous.
User-Agent: Googlebot
Allow: /

User-Agent: Bingbot
Allow: /

User-Agent: DuckDuckBot
Allow: /

User-Agent: YandexBot
Allow: /

# IndexNow bots that fetch the verification key.
User-Agent: IndexNow
Allow: /

User-Agent: BingPreview
Allow: /

Host: ${root}
Sitemap: ${root}/sitemap-index.xml
`;

export const dynamic = "force-static";

export function GET() {
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
