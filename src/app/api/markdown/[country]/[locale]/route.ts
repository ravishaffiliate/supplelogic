import { homeMarkdown } from "@/lib/agent-content";

// Markdown version of a localized homepage. The middleware rewrites
// /{country}/{locale} here when the request prefers text/markdown, so agents
// get a compact document instead of ~250 KB of HTML.
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ country: string; locale: string }> }
) {
  const { country, locale } = await params;
  return new Response(homeMarkdown(country.toLowerCase(), locale.toLowerCase()), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      // Never let a shared cache hand this to a browser asking for HTML.
      "Cache-Control": "private, no-store",
    },
  });
}
