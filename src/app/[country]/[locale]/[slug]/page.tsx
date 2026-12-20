import type { Metadata, Viewport } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import { CheckCircle } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"

import CategoryReviewsSection from "@/components/category-reviews-section"
import { CategoriesSection } from "@/components/home/CategoriesSection"
import { ProductknowMoreSection } from "@/components/productKnowMore"

import { getTranslation, type Locale } from "@/lib/i18n"
import { countryNamesByISO } from "@/lib/country"
import { SITE_ORIGIN, primaryHreflang, robotsFor } from "@/lib/seo"
import { JsonLd } from "@/components/JsonLd"
import { breadcrumbSchema, faqPageSchema } from "@/lib/structured-data"
import { getCategoryLabel, type ProductCategory } from "@/lib/products-catalog"
import { ProductLinks } from "@/components/ProductLinks"

/* ------------------------------------------------------------------ */
/* Viewport */
/* ------------------------------------------------------------------ */
export function generateViewport(): Viewport {
  return {
    width: "device-width",
    initialScale: 1,
  }
}

/* ------------------------------------------------------------------ */
/* Category mapping */
/* ------------------------------------------------------------------ */
export type CategoryKey = "weightLoss" | "oralProbiotics" | "dietarySupplements"

const CATEGORY_MAP: Record<string, CategoryKey> = {
  "weight-loss-supplements": "weightLoss",
  "dental-health-supplements": "oralProbiotics",
  "dietary-supplements": "dietarySupplements",
} as const

function getCategoryKey(slug: string): CategoryKey | null {
  return CATEGORY_MAP[slug as keyof typeof CATEGORY_MAP] ?? null
}

// Don't pre-render every country×locale×category combination at build time
// (that's 1500+ pages). Render on first request, cache for 1 hour.
export const revalidate = 3600;

/* ------------------------------------------------------------------ */
/* Metadata with Dynamic Hreflang */
/* ------------------------------------------------------------------ */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; locale: string; slug: string }>
}): Promise<Metadata> {
  const { country, locale, slug } = await params

  const safeLocale: Locale = locale === "es" ? "es" : "en"
  const translations = await getTranslation(safeLocale)
  const categoryKey = getCategoryKey(slug)

  if (!categoryKey || !translations?.[categoryKey]?.seo) {
    // Unknown category → the page renders a 404, so keep it out of the index.
    return {
      title: "Supplements – Not Found",
      description: "Category not found",
      robots: { index: false, follow: false },
    }
  }

  const t = translations[categoryKey]

  // hreflang cluster limited to the primary markets.
  const langMap = primaryHreflang((cty, lang) => `/${cty}/${lang}/${slug}`);

  return {
    title: `${t.seo.title} | ${countryNamesByISO[country?.toLowerCase() as keyof typeof countryNamesByISO]}`,
    description: t.seo.description,
    metadataBase: new URL(SITE_ORIGIN),
    alternates: {
      canonical: `/${country}/${safeLocale}/${slug}`,
      languages: langMap,
    },
    robots: robotsFor(country),
    openGraph: {
      title: t.seo.title,
      description: t.seo.description,
      url: `${SITE_ORIGIN}/${country}/${safeLocale}/${slug}`,
      locale: `${safeLocale}_${country.toUpperCase()}`,
      type: "website",
    }
  }
}

/* ------------------------------------------------------------------ */
/* Page Component */
/* ------------------------------------------------------------------ */
export default async function SupplementsPage({
  params,
}: {
  params: Promise<{ country: string; locale: string; slug: string }>
}) {
  const { country, locale, slug } = await params

  const safeLocale: Locale = locale === "es" ? "es" : "en"
  const translations = await getTranslation(safeLocale)
  const categoryKey = getCategoryKey(slug)

  // Unknown slug → return a real HTTP 404 instead of a 200 "soft 404". Serving
  // 200 for non-existent categories is what let Search Console accumulate these
  // as crawl waste; notFound() renders not-found.tsx with a 404 status.
  if (!categoryKey) notFound()

  const t = translations?.[categoryKey]

  if (!t) notFound()

  const knowMoreData = translations.knowMore?.[categoryKey]

  // Structured data: Home › Category breadcrumb + FAQPage (only when the
  // category actually ships FAQs, so we never emit an empty FAQPage).
  const faqItems = Array.isArray(t.faqs?.items)
    ? t.faqs.items
        .map((f: any) => ({ question: f.question, answer: f.answer }))
        .filter((f: { question?: string; answer?: string }) => f.question && f.answer)
    : []

  const structuredData: object[] = [
    breadcrumbSchema([
      { name: "Home", path: `/${country}/${safeLocale}` },
      { name: getCategoryLabel(slug as ProductCategory), path: `/${country}/${safeLocale}/${slug}` },
    ]),
  ]
  if (faqItems.length) structuredData.push(faqPageSchema(faqItems))

  return (
    <main className="min-h-screen bg-white">
      <JsonLd data={structuredData} />
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <CategoriesSection
          translations={translations}
          locale={safeLocale}
          categoryFilter={categoryKey}
          country={country}
        />
      </section>

      {t.benefits && (
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
              {t.benefits.title}
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {t.benefits.items.map((item: string, i: number) => (
                <Card key={i} className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <CheckCircle className="mx-auto mb-4 h-10 w-10 text-emerald-500" />
                    <p className="text-gray-700 font-medium">{item}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {t.trustBadges && (
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-2xl font-semibold mb-8">{t.trustBadges.title}</h3>
            <div className="flex flex-wrap justify-center gap-8">
              {t.trustBadges.items.map((b: any, i: number) => (
                <div key={i} className="flex flex-col items-center">
                  <Image src={b.image} alt={b.alt} width={90} height={90} className="object-contain" />
                  <p className="mt-2 text-sm text-gray-600">{b.alt}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CategoryReviewsSection category={slug} translations={translations} />

      {t.faqs && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-10">{t.faqs.title}</h2>
            <Accordion type="single" collapsible className="w-full">
              {t.faqs.items.map((faq: any, i: number) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      )}

      {knowMoreData && (
        <ProductknowMoreSection translations={{ productKnowMore: knowMoreData }} />
      )}

      {/* Reliable, server-rendered internal links to every product in this
          category (hardcoded to /us/en). */}
      <ProductLinks
        category={slug as ProductCategory}
        heading={`All ${getCategoryLabel(slug as ProductCategory)} reviews`}
      />
    </main>
  )
}

