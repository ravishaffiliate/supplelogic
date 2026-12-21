import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export const validCountryISOs = [
  "ad", "ae", "af", "ag", "ai", "al", "am", "ao", "ar", "as", "at", "au", "aw", "ax", "az",
  "ba", "bb", "bd", "be", "bf", "bg", "bh", "bi", "bj", "bl", "bm", "bn", "bo", "bq", "br",
  "bs", "bt", "bv", "bw", "by", "bz", "ca", "cc", "cd", "cf", "cg", "ch", "ci", "ck", "cl",
  "cm", "cn", "co", "cr", "cu", "cv", "cw", "cx", "cy", "cz", "de", "dj", "dk", "dm", "do",
  "dz", "ec", "ee", "eg", "eh", "er", "es", "et", "fi", "fj", "fk", "fm", "fo", "fr", "ga",
  "gb", "gd", "ge", "gf", "gg", "gh", "gi", "gl", "gm", "gn", "gp", "gq", "gr", "gt", "gu",
  "gw", "gy", "hk", "hm", "hn", "hr", "ht", "hu", "id", "ie", "il", "im", "in", "io", "iq",
  "ir", "is", "it", "je", "jm", "jo", "jp", "ke", "kg", "kh", "ki", "km", "kn", "kp", "kr",
  "kw", "ky", "kz", "la", "lb", "lc", "li", "lk", "lr", "ls", "lt", "lu", "lv", "ly", "ma",
  "mc", "md", "me", "mf", "mg", "mh", "mk", "ml", "mm", "mn", "mo", "mp", "mq", "mr", "ms",
  "mt", "mu", "mv", "mw", "mx", "my", "mz", "na", "nc", "ne", "nf", "ng", "ni", "nl", "no",
  "np", "nr", "nu", "nz", "om", "pa", "pe", "pf", "pg", "ph", "pk", "pl", "pm", "pn", "pr",
  "ps", "pt", "pw", "py", "qa", "re", "ro", "rs", "ru", "rw", "sa", "sb", "sc", "sd", "se",
  "sg", "sh", "si", "sj", "sk", "sl", "sm", "sn", "so", "sr", "ss", "st", "sv", "sx", "sy",
  "sz", "tc", "td", "tf", "tg", "th", "tj", "tk", "tl", "tm", "tn", "to", "tr", "tt", "tv",
  "tz", "ua", "ug", "um", "us", "uy", "uz", "va", "vc", "ve", "vg", "vi", "vn", "vu", "wf",
  "ws", "ye", "yt", "za", "zm", "zw",
];
export const validLocales = ["en", "es"];

// Default values for country and locale
const defaultCountry = "in";
const defaultLocale = "en";

// How long we'll wait on the external IP-geolocation API before giving up.
// Without this cap a slow/unreachable upstream makes the whole request hang
// until the platform returns a 504 — which is exactly what Search Console was
// reporting as "Server error (5xx)" for crawled URLs.
const GEO_FETCH_TIMEOUT_MS = 1500;

// Search-engine crawlers. We never run the per-request geolocation fetch for
// these: a bot has no meaningful IP-country, and making it wait on (or fail at)
// an external API is what generated the 5xx crawl errors. Bots hitting a
// non-localized URL get a clean, instant 301 to the default market instead.
const BOT_UA_REGEX =
  /bot|crawler|spider|crawling|googlebot|bingbot|slurp|duckduckbot|baiduspider|yandex|sogou|exabot|facebookexternalhit|facebot|ia_archiver|adsbot|mediapartners|google-inspectiontool|chrome-lighthouse/i;

function isBot(req: NextRequest): boolean {
  return BOT_UA_REGEX.test(req.headers.get("user-agent") ?? "");
}

const HOME_LINK_HEADER = [
  '</llms.txt>; rel="alternate"; type="text/plain"',
  '</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"',
].join(", ");

/** True when the client explicitly asks for Markdown (browsers never do). */
function prefersMarkdown(req: NextRequest): boolean {
  return /\btext\/markdown\b/i.test(req.headers.get("accept") ?? "");
}

/**
 * Get the browser language from the request headers
 * @param req NextRequest object
 * @returns The detected browser language or the default locale
 */
function getBrowserLanguage(req: NextRequest): string {
  const acceptLanguageHeader = req.headers.get("accept-language");
  if (!acceptLanguageHeader) return defaultLocale;
  const browserLanguage = acceptLanguageHeader.split(",")[0]?.split("-")[0];
  return validLocales.includes(browserLanguage) ? browserLanguage : defaultLocale;
}

/**
 * Fetch user location data using the client's IP address from the request
 * @param req NextRequest object
 * @returns Object containing country, language, and IP data
 */
async function fetchUserLocation(req: NextRequest): Promise<{ country: string; language: string; ipData: any }> {
  const clientIP =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "0.0.0.0";

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), GEO_FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(`https://ip.nesscoindia.com/${clientIP}`, {
      headers: {
        "User-Agent": "NextJS-Middleware",
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const ipData = await response.json();

    return {
      country: ipData.country.toLowerCase(),
      language: defaultLocale,
      ipData: ipData,
    };
  } catch (error) {
    console.error("Error in fetchUserLocation:", error);
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Middleware function to handle country and language redirection
 * @param req NextRequest object
 * @returns NextResponse object
 */
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Parse country and language from the URL
  const pathParts = pathname.split("/").filter(Boolean);
  
  let pathIndex = 0;
  let urlCountry: string | null = null;
  let urlLanguage: string | null = null;

  if (validCountryISOs.includes(pathParts[pathIndex]?.toLowerCase())) {
    urlCountry = pathParts[pathIndex]?.toLowerCase();
    pathIndex++;
  }
  if (validLocales.includes(pathParts[pathIndex]?.toLowerCase())) {
    urlLanguage = pathParts[pathIndex]?.toLowerCase();
    pathIndex++;
  }

  const remainingPath = pathParts.slice(pathIndex);

  const isLocalizedPage = !!(urlCountry && urlLanguage && pathIndex === 2);
  const isLocaleHome = isLocalizedPage && remainingPath.length === 0;

  // Agents that ask for Markdown get a compact Markdown version of the
  // homepage instead of the full HTML.
  if (isLocaleHome && prefersMarkdown(req)) {
    return NextResponse.rewrite(new URL(`/api/markdown/${urlCountry}/${urlLanguage}`, req.url));
  }

  // Prepare the response
  const res = NextResponse.next();
  res.headers.set("x-next-url-path", req.nextUrl.pathname);
  res.headers.set("x-next-url-query", req.nextUrl.search);
  if (isLocaleHome) {
    // Point agents at the machine-readable versions of the site.
    res.headers.set("Link", HOME_LINK_HEADER);
    res.headers.set("Vary", "Accept");
  }

  // If both country and language are valid at the start, continue
  if (isLocalizedPage) {
    return res;
  }

  // Helper: build the localized redirect for a resolved country/language.
  const redirectTo = (country: string, language: string) => {
    const newPathParts = [country, language, ...remainingPath];
    const url = req.nextUrl.clone();
    url.pathname = `/${newPathParts.join("/")}`;
    return NextResponse.redirect(url.toString(), 301);
  };

  // Crawlers: never block on the external geolocation API (that hang is what
  // surfaced as "Server error (5xx)" in Search Console). Send them straight to
  // a stable, default-market URL with a clean 301 — no third-party dependency.
  if (isBot(req)) {
    return redirectTo(
      urlCountry ?? defaultCountry,
      urlLanguage ?? defaultLocale
    );
  }

  try {
    // Fetch user location data (time-boxed; see GEO_FETCH_TIMEOUT_MS).
    const userLocation = await fetchUserLocation(req);
    const detectedCountry = userLocation.country;
    const browserLanguage = getBrowserLanguage(req);

    // Determine final country and language
    const finalCountry = urlCountry
      ? urlCountry
      : validCountryISOs.includes(detectedCountry)
        ? detectedCountry
        : defaultCountry;

    const finalLanguage = urlLanguage
      ? urlLanguage
      : validLocales.includes(browserLanguage)
        ? browserLanguage
        : defaultLocale;

    return redirectTo(finalCountry, finalLanguage);
  } catch (error) {
    console.error("Error in middleware:", error);
    // Redirect with default country and locale in case of fetch error
    return redirectTo(
      urlCountry ?? defaultCountry,
      urlLanguage ?? defaultLocale
    );
  }
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|assets|favicon-96x96.png|favicon-180x180.png|favicon.ico|favicon.svg|google059bd1b2c050b28b.html|robots.txt|\\.well-known|sw.js|manifest.webmanifest|[^/]+\\.txt$|api|^app$|^app/|sitemap-index.xml|[a-zA-Z]{2}/sitemap.xml|[a-zA-Z]{2}/[a-zA-Z]{2}/sitemap.xml).*)",
  ],
};