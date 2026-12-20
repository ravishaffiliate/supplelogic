import type { Metadata, Viewport } from "next"
import { notFound } from "next/navigation"

import ProductDetailPageClient from "./ProductDetailPageClient"
import { getTranslation, type Locale } from "@/lib/i18n"
import type { ProductDetail } from "./product-data"
import { countryNamesByISO } from "@/lib/country"
import { SITE_ORIGIN, primaryHreflang, robotsFor } from "@/lib/seo"
import { PRODUCT_HIERARCHY } from "@/lib/constants"
import { JsonLd } from "@/components/JsonLd"
import { productSchema, breadcrumbSchema, faqPageSchema } from "@/lib/structured-data"
import { getCategoryLabel, type ProductCategory } from "@/lib/products-catalog"
import { ProductLinks } from "@/components/ProductLinks"

export function generateViewport(): Viewport {
  return { width: "device-width", initialScale: 1 }
}

type CategoryKey = "weightLoss" | "oralProbiotics" | "dietarySupplements"

function getCategoryKey(slug: string): CategoryKey | null {
  const map: Record<string, CategoryKey> = {
    "weight-loss-supplements": "weightLoss",
    "dental-health-supplements": "oralProbiotics",
    "dietary-supplements": "dietarySupplements",
  }
  return map[slug] || null
}

// A product page is only valid when the product belongs to THIS category.
// PRODUCT_HIERARCHY (the same source the sitemap uses) is the single source of
// truth for which product ids live under which category slug, so the page and
// the sitemap can never disagree.
function isValidCategoryProduct(slug: string, id: string): boolean {
  return PRODUCT_HIERARCHY[slug]?.includes(id) ?? false
}

// Don't pre-render every country×locale×product combination at build time
// (that's 4500+ pages). Render on first request, cache for 1 hour.
export const revalidate = 3600;

/* ------------------------------------------------------------------ */
/* Metadata with Dynamic Hreflang */
/* ------------------------------------------------------------------ */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; locale: Locale; slug: string; id: string }>
}): Promise<Metadata> {
  const { country, locale, slug, id } = await params

  const translations = await getTranslation(locale)
  const categoryKey = getCategoryKey(slug)

  // Unknown category OR a product that doesn't belong to it → the page 404s, so
  // keep it noindex (prevents indexable near-duplicates like
  // /weight-loss-supplements/zencortex).
  if (!categoryKey || !isValidCategoryProduct(slug, id))
    return { title: "Page Not Found", robots: { index: false, follow: false } }

  const product = translations.products?.[id] as ProductDetail | undefined

  if (!product?.seo) {
    return {
      title: translations.common?.productNotFound ?? "Product Not Found",
      robots: { index: false, follow: false },
    }
  }

  // hreflang cluster limited to the primary markets.
  const langMap = primaryHreflang((cty, lang) => `/${cty}/${lang}/${slug}/${id}`);

  const fallbackImage = "https://res.cloudinary.com/ddywjrr08/image/upload/v1758422485/mitolyn-bottle_dj1mxc.webp"

  return {
    title: `${product.seo.title} | ${countryNamesByISO[country?.toLowerCase() as keyof typeof countryNamesByISO]}`,
    description: product.seo.description,
    keywords: product.seo.keywords?.join(", "),
    metadataBase: new URL(SITE_ORIGIN),
    alternates: {
      canonical: `/${country}/${locale}/${slug}/${id}`,
      languages: langMap,
    },
    robots: robotsFor(country),
    openGraph: {
      title: product.seo.title,
      description: product.seo.description,
      url: `${SITE_ORIGIN}/${country}/${locale}/${slug}/${id}`,
      siteName: "SuppleLogic",
      images: [{ url: product.image || fallbackImage, width: 1200, height: 630, alt: product.name }],
      locale: `${locale}_${country.toUpperCase()}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: product.seo.title,
      description: product.seo.description,
      images: [product.image || fallbackImage],
    },
  }
}

/* ------------------------------------------------------------------ */
/* Page Component */
/* ------------------------------------------------------------------ */
export default async function ProductPage({
  params,
}: {
  params: Promise<{ country: string; locale: Locale; slug: string; id: string }>
}) {
  const { country, locale, slug, id } = await params

  const translations = await getTranslation(locale)
  const categoryKey = getCategoryKey(slug)

  // Unknown category, or a product that doesn't belong to this category → real
  // 404 instead of a soft-duplicate 200. See isValidCategoryProduct above.
  if (!categoryKey || !isValidCategoryProduct(slug, id)) notFound()

  const product = translations.products?.[id] as ProductDetail | undefined
  if (!product) notFound()

  const categoryTranslations = translations[categoryKey]
  if (!categoryTranslations) notFound()

  const categoryProducts = categoryTranslations.productsSection?.products ?? []
  const relatedProducts = categoryProducts
    .filter((p: any) => String(p.id) !== id)
    .map((p: any) => ({ ...p, id: String(p.id) }))

  // Per-country structured data — Product (offer + on-page rating), a
  // Home › Category › Product breadcrumb, and the product FAQs. All emitted
  // here via the validated builders so there's a single, schema-valid copy
  // (ProductDetailPageClient no longer ships its own duplicate JSON-LD).
  // URLs match the page canonical.
  const productPath = `/${country}/${locale}/${slug}/${id}`
  const categoryLabel = getCategoryLabel(slug as ProductCategory)

  const structuredData: object[] = [
    productSchema({
      name: product.name,
      description: product.seo?.description ?? product.description,
      image: product.image,
      path: productPath,
      ratingValue: product.rating,
      reviewCount: product.reviews,
      price: product.price,
    }),
    breadcrumbSchema([
      { name: "Home", path: `/${country}/${locale}` },
      { name: categoryLabel, path: `/${country}/${locale}/${slug}` },
      { name: product.name, path: productPath },
    ]),
  ]

  const productFaqs = Array.isArray(product.faqs)
    ? product.faqs
        .map((f) => ({ question: f.q, answer: f.a }))
        .filter((f) => f.question && f.answer)
    : []
  if (productFaqs.length) structuredData.push(faqPageSchema(productFaqs))

  return (
    <>
      <JsonLd data={structuredData} />
      <ProductDetailPageClient
        product={product}
        translations={translations}
        locale={locale}
        country={country}
        categoryKey={categoryKey}
        slug={slug}
        id={id}
        relatedProducts={relatedProducts}
      />
      {/* In-body internal links to the other products in this category (the
          client component renders none). Hardcoded to /us/en. */}
      <ProductLinks category={slug as ProductCategory} excludeSlug={id} />
    </>
  )
}

