/**
 * IndexNow client.
 *
 * IndexNow is the open protocol used by Bing, Yandex, Naver, Seznam, and
 * Yep to receive low-latency notifications when site content changes.
 * One submission notifies all participating engines.
 *
 * Spec: https://www.indexnow.org/documentation
 *
 * Verification:
 *   The key file at /<KEY>.txt must contain the same key value. We host it
 *   from `public/<KEY>.txt` so it is served at the site root.
 *
 * Endpoint:
 *   POST https://api.indexnow.org/IndexNow  (forwards to all engines)
 *   Up to 10,000 URLs per request. URLs must share the host in the body.
 */

import { BASE_URL } from "@/lib/constants";

export const INDEXNOW_KEY =
  process.env.INDEXNOW_KEY ?? "cd7827efe45a4d49885bf87adc776c49";

export const INDEXNOW_HOST = (() => {
  try {
    return new URL(BASE_URL).host;
  } catch {
    return "www.supplelogic.com";
  }
})();

export const INDEXNOW_KEY_LOCATION = `${BASE_URL.replace(
  /\/$/,
  ""
)}/${INDEXNOW_KEY}.txt`;

const ENDPOINT = "https://api.indexnow.org/IndexNow";
const MAX_URLS_PER_BATCH = 10_000;

export type IndexNowSubmissionResult = {
  totalUrls: number;
  batches: Array<{
    count: number;
    status: number;
    statusText: string;
    ok: boolean;
    body?: string;
  }>;
  ok: boolean;
};

/**
 * Strip URLs that don't share the configured host. IndexNow rejects mixed
 * hosts in a single submission and returns 422.
 */
function filterUrlsForHost(urls: string[]): string[] {
  const seen = new Set<string>();
  const filtered: string[] = [];
  for (const u of urls) {
    if (!u) continue;
    let parsed: URL;
    try {
      parsed = new URL(u);
    } catch {
      continue;
    }
    if (parsed.host !== INDEXNOW_HOST) continue;
    if (seen.has(parsed.toString())) continue;
    seen.add(parsed.toString());
    filtered.push(parsed.toString());
  }
  return filtered;
}

function chunk<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

export async function submitToIndexNow(
  urls: string[]
): Promise<IndexNowSubmissionResult> {
  const cleaned = filterUrlsForHost(urls);

  if (cleaned.length === 0) {
    return { totalUrls: 0, batches: [], ok: true };
  }

  const batches = chunk(cleaned, MAX_URLS_PER_BATCH);
  const results: IndexNowSubmissionResult["batches"] = [];

  for (const batch of batches) {
    const body = JSON.stringify({
      host: INDEXNOW_HOST,
      key: INDEXNOW_KEY,
      keyLocation: INDEXNOW_KEY_LOCATION,
      urlList: batch,
    });

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          Accept: "application/json",
        },
        body,
      });

      let text = "";
      try {
        text = await res.text();
      } catch {
        text = "";
      }

      results.push({
        count: batch.length,
        status: res.status,
        statusText: res.statusText,
        ok: res.ok,
        body: text || undefined,
      });
    } catch (err) {
      results.push({
        count: batch.length,
        status: 0,
        statusText: err instanceof Error ? err.message : "fetch failed",
        ok: false,
      });
    }
  }

  return {
    totalUrls: cleaned.length,
    batches: results,
    ok: results.every((r) => r.ok),
  };
}
