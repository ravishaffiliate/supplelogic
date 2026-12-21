/**
 * Small HTML builders shared by the dental articles, so callouts, tables and
 * product links look the same in every post. Output is trusted static HTML.
 */

import type { DentalProductSlug } from "./types";

const REVIEW_BASE = "/us/en/dental-health-supplements";

export const DENTAL_CATEGORY_URL = REVIEW_BASE;

const PRODUCT_NAMES: Record<DentalProductSlug, string> = {
  prodentim: "ProDentim",
  dentolyn: "Dentolyn",
  dentalprime: "DentalPrime",
  provadent: "ProvaDent",
};

/** Link to one of our dental product review pages. */
export function review(slug: DentalProductSlug, text?: string): string {
  return `<a href="${REVIEW_BASE}/${slug}">${text ?? `our ${PRODUCT_NAMES[slug]} review`}</a>`;
}

/** Link to the dental-health category page. */
export function category(text = "dental health supplement reviews"): string {
  return `<a href="${REVIEW_BASE}">${text}</a>`;
}

/** Link to another article in this series. */
export function post(slug: string, text: string): string {
  return `<a href="/blog/${slug}">${text}</a>`;
}

/** External source citation. */
export function cite(url: string, text: string): string {
  return `<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
}

/** The 40–50 word direct answer placed at the top of a post. */
export function answer(text: string): string {
  return `<p class="!text-[1.12rem] !leading-relaxed"><strong>Short answer:</strong> ${text}</p>`;
}

type Tone = "emerald" | "amber" | "sky" | "rose";

const TONES: Record<Tone, string> = {
  emerald: "border-emerald-200 bg-emerald-50/70",
  amber: "border-amber-200 bg-amber-50/70",
  sky: "border-sky-200 bg-sky-50/70",
  rose: "border-rose-200 bg-rose-50/70",
};

/** Boxed callout. `body` is HTML. */
export function box(title: string, body: string, tone: Tone = "emerald"): string {
  return `<div class="not-prose my-8 rounded-2xl border ${TONES[tone]} p-5 md:p-6 text-[0.98rem] leading-relaxed text-stone-700 [&_a]:font-medium [&_a]:text-emerald-700 [&_a:hover]:underline [&_li]:mt-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5 [&_p+p]:mt-2"><p class="font-serif text-lg font-semibold text-stone-900 !mb-2">${title}</p>${body}</div>`;
}

/** Scannable comparison / self-check table. Cells are HTML. */
export function table(head: string[], rows: string[][], caption?: string): string {
  const th = head.map((h) => `<th>${h}</th>`).join("");
  const tr = rows
    .map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<td><strong>${c}</strong></td>` : `<td>${c}</td>`)).join("")}</tr>`)
    .join("");
  const cap = caption ? `<caption class="caption-bottom pt-2 text-xs text-stone-500">${caption}</caption>` : "";
  return `<div class="overflow-x-auto"><table>${cap}<thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`;
}

/** Day-by-day timeline. */
export function timeline(title: string, steps: [string, string][]): string {
  const items = steps
    .map(
      ([when, what]) =>
        `<li class="relative pl-6 pb-4 last:pb-0 border-l-2 border-emerald-200"><span class="absolute -left-[7px] top-1 size-3 rounded-full bg-emerald-600"></span><p class="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-800">${when}</p><p class="mt-1 text-stone-700">${what}</p></li>`
    )
    .join("");
  return `<div class="not-prose my-8 rounded-2xl border border-stone-200 bg-white p-5 md:p-6"><p class="font-serif text-lg font-semibold text-stone-900 mb-4">${title}</p><ol class="ml-1">${items}</ol></div>`;
}

/** Bridge paragraph that hands the reader to a money page. */
export function bridge(html: string): string {
  return `<div class="not-prose my-8 rounded-2xl border border-stone-200 bg-gradient-to-br from-emerald-50 via-white to-amber-50/60 p-5 md:p-6 text-[0.98rem] leading-relaxed text-stone-700 [&_a]:font-semibold [&_a]:text-emerald-700 [&_a:hover]:underline">${html}</div>`;
}

/** The standard "explore dental supplements" bridge used across the series. */
export function dentalHub(lead: string, picks: DentalProductSlug[]): string {
  const links = picks.map((p) => review(p, PRODUCT_NAMES[p])).join(", ");
  return bridge(
    `<p>${lead}</p><p class="mt-2">Compare the options in our ${category()} — including ${links}.</p>`
  );
}

/** Common primary sources. */
export const SRC = {
  nidcrGum: cite("https://www.nidcr.nih.gov/health-info/gum-disease", "NIDCR: Gum (periodontal) disease"),
  nidcrDecay: cite("https://www.nidcr.nih.gov/health-info/tooth-decay", "NIDCR: Tooth decay"),
  nidcrDryMouth: cite("https://www.nidcr.nih.gov/health-info/dry-mouth", "NIDCR: Dry mouth"),
  cdcOral: cite("https://www.cdc.gov/oral-health/", "CDC: Oral health"),
  ada: cite("https://www.ada.org/", "American Dental Association"),
  adaSeal: cite("https://www.ada.org/resources/research/science/ada-seal-of-acceptance/", "ADA Seal of Acceptance"),
  mouthHealthy: cite("https://www.mouthhealthy.org/", "ADA MouthHealthy"),
  fdaSupp: cite("https://www.fda.gov/food/dietary-supplements", "FDA: Dietary supplements"),
  ods: cite("https://ods.od.nih.gov/", "NIH Office of Dietary Supplements"),
  pubmed: (term: string, text: string) =>
    cite(`https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(term)}`, text),
};

/** "Sources" list rendered at the end of a post. */
export function sources(items: string[]): string {
  return `<ul class="text-sm">${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
}
