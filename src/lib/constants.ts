// app/lib/constants.ts
// Base URL for production and localhost

import { validCountryISOs, validLocales } from "@/middleware";


export const BASE_URL = "https://www.supplelogic.com";
// export const BASE_URL = "http://localhost:8890";

// Countries (ISO 3166-1 alpha-2)
export const COUNTRIES = validCountryISOs;

// Languages supported by the app (must match middleware validLocales)
export const LANGUAGES = validLocales;

// Markets we actively target for indexing. Every one of the 250 validCountryISOs
// still RESOLVES (a visitor from anywhere gets a working page), but only these
// are advertised in the sitemap/IndexNow and marked index,follow. Pages for any
// other country are served with noindex so Google consolidates ranking on these
// markets instead of trying (and refusing) to index ~250 near-duplicate copies.
export const PRIMARY_COUNTRIES = [
    "us", "gb", "ca", "au", "in", "ie", "nz", "za", // English-first markets
    "es", "mx", "ar", "co", "cl",                   // Spanish-first markets
];

export function isPrimaryCountry(country?: string | null): boolean {
    return !!country && PRIMARY_COUNTRIES.includes(country.toLowerCase());
}

// Top-level static pages that exist as actual route folders under [country]/[locale]
// Empty string represents the locale home page.
export const STATIC_PAGES = [
    "",
    "about",
    "contact",
    "privacy",
    "reviews",
    "terms",
];

// Category pages (handled by [country]/[locale]/[slug]/page.tsx)
export const CATEGORIES = [
    "weight-loss-supplements",
    "dental-health-supplements",
    "dietary-supplements",
];

// Product hierarchy: real product pages handled by [country]/[locale]/[slug]/[id]/page.tsx
// Each entry must have a corresponding key in src/locales/product.json under "products".
export const PRODUCT_HIERARCHY: Record<string, string[]> = {
    "weight-loss-supplements": [
        "metolyn",
        "leanbiome",
        "sleep-lean",
        "bellyflush",
        "citrusburn",
    ],
    "dental-health-supplements": [
        "prodentim",
        "dentolyn",
        "dentalprime",
        "provadent",
    ],
    "dietary-supplements": [
        "pineal-xt",
        "prostavive",
        "glucoberry",
        "joint-genesis",
        "sugar-defender",
        "zencortex",
    ],
};

// Totals (per locale × country)
export const TOTAL_STATIC_URLS =
    STATIC_PAGES.length * COUNTRIES.length * LANGUAGES.length;
export const TOTAL_CATEGORY_URLS =
    CATEGORIES.length * COUNTRIES.length * LANGUAGES.length;
export const TOTAL_PRODUCT_URLS =
    Object.values(PRODUCT_HIERARCHY).flat().length *
    COUNTRIES.length *
    LANGUAGES.length;
export const TOTAL_URLS =
    TOTAL_STATIC_URLS + TOTAL_CATEGORY_URLS + TOTAL_PRODUCT_URLS;
export const URLS_PER_SITEMAP = 50000; // Google limit