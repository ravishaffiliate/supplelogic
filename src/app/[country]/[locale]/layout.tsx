// src/app/[country]/[locale]/layout.tsx
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";
import { getTranslation, type Locale } from "@/lib/i18n";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import { TranslationProvider } from "@/context/TranslationContext";
import { countryNamesByISO } from "@/lib/country";
import { SITE_ORIGIN, primaryHreflang, robotsFor } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/structured-data";
import { WebMcpTools } from "@/components/WebMcpTools";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

// generateMetadata: async + await params + return
export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; locale: string }>;
}): Promise<Metadata> {
  const { country, locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const t = await getTranslation(locale); // Ensure getTranslation is async if needed

  // hreflang cluster is limited to the markets we actually target for indexing.
  const langMap = primaryHreflang((cty, lang) => `/${cty}/${lang}`);

  return {
    title:  `${t.seo.title} | ${countryNamesByISO[(country?.toLowerCase() as keyof typeof countryNamesByISO)] || country || 'Unknown'}`,
    description: t.seo.description,
    keywords: t.seo.keywords,
    metadataBase: new URL(SITE_ORIGIN),
    alternates: {
      canonical: `/${country}/${locale}`,
      languages: langMap,
    },
    openGraph: {
      title: t.seo.title,
      description: t.seo.description,
      url: `${SITE_ORIGIN}/${country}/${locale}`,
      siteName: "Mitolyn Official",
      images: [
        {
          url: "https://res.cloudinary.com/ddywjrr08/image/upload/v1758422485/mitolyn-bottle_dj1mxc.webp",
          width: 1200,
          height: 630,
          alt: t.seo.title,
        },
      ],
      locale: `${locale}_${country.toUpperCase()}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t.seo.title,
      description: t.seo.description,
      images: [
        "https://res.cloudinary.com/ddywjrr08/image/upload/v1758422485/mitolyn-bottle_dj1mxc.webp",
      ],
    },
    // Only the primary markets are indexable; every other country is served
    // noindex,follow so Google consolidates ranking instead of treating 250
    // near-identical country copies as duplicates.
    robots: robotsFor(country),
    viewport: "width=device-width, initial-scale=1", // Mobile responsiveness
    // You can add more like verification for Google Search Console if needed
    // verification: { google: "your-google-site-verification-code" },
  };
}

// Layout: async + await params
export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ country: string; locale: string }>;
}) {
  const { country, locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const translations = await getTranslation(locale); // Ensure async if needed
  // Header and Footer are client components, so every prop is serialized into
  // the page. Pass only the strings they read: the full translation bundle
  // (~150 KB of product copy) was being shipped on every page.
  const chromeTranslations = {
    nav: translations.nav,
    footer: translations.footer,
    categories: {
      weightLoss: translations.categories?.weightLoss,
      energy: translations.categories?.energy,
      wellness: translations.categories?.wellness,
    },
  };

  return (
    <html lang={locale} className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <body data-hydrated="true" className="min-h-screen flex flex-col">
        {/* Site-wide identity for search engines (same JSON-LD approach the blog
            post page uses). */}
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Header country={country} locale={locale} translations={chromeTranslations} />
        <main className="flex-grow">
          <TranslationProvider locale={locale}>{children}</TranslationProvider>
        </main>
        <Footer country={country} locale={locale} translations={chromeTranslations} />
        <WebMcpTools />
      </body>
    </html>
  );
}