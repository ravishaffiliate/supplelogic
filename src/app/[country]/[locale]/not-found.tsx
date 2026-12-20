import Link from "next/link";
import { LINK_BASE } from "@/lib/links";
import {
  PRODUCT_CATALOG,
  getProductInternalUrl,
  getCategoryUrl,
  getCategoryLabel,
  type ProductCategory,
} from "@/lib/products-catalog";

// Rendered (with a 404 status) whenever a page calls notFound() — e.g. an
// unknown category slug, a missing product id, or a deleted blog post. It sits
// under [country]/[locale], so the Header/Footer from the locale layout still
// wrap it. Instead of a dead-end "Back to home", we surface related content —
// popular pages and product reviews — so a lost visitor (or crawler) always has
// real, working links to follow. Every link is hardcoded to the /us/en market.

const POPULAR_PAGES: { label: string; href: string }[] = [
  { label: "All Reviews", href: `${LINK_BASE}/reviews` },
  { label: "Blog", href: `${LINK_BASE}/blog` },
  { label: "Weight Loss Supplements", href: getCategoryUrl("weight-loss-supplements") },
  { label: "Dental Health Supplements", href: getCategoryUrl("dental-health-supplements") },
  { label: "Dietary Supplements", href: getCategoryUrl("dietary-supplements") },
  { label: "About Us", href: `${LINK_BASE}/about` },
];

// A balanced set of popular reviews (up to 3 per category) drawn from the
// catalog, so the links always resolve to real product pages.
const POPULAR_REVIEWS = (
  [
    "weight-loss-supplements",
    "dental-health-supplements",
    "dietary-supplements",
  ] as ProductCategory[]
).flatMap((cat) =>
  PRODUCT_CATALOG.filter((p) => p.category === cat).slice(0, 3)
);

export default function LocaleNotFound() {
  return (
    <main className="px-4 py-20">
      {/* 404 hero */}
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
          404
        </p>
        <h1 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-md text-gray-600">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
          Try one of these popular pages instead.
        </p>
        <Link
          href={LINK_BASE}
          className="mt-8 inline-flex items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          Back to home
        </Link>
      </div>

      {/* Related pages */}
      <div className="mx-auto mt-16 max-w-4xl">
        <h2 className="text-center text-lg font-semibold text-gray-900">
          Explore these pages
        </h2>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          {POPULAR_PAGES.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-emerald-400 hover:text-emerald-700"
            >
              {page.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Related content: popular product reviews */}
      <div className="mx-auto mt-14 max-w-5xl">
        <h2 className="text-center text-lg font-semibold text-gray-900">
          Popular supplement reviews
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {POPULAR_REVIEWS.map((product) => (
            <li key={product.slug}>
              <Link
                href={getProductInternalUrl(product)}
                className="block rounded-lg border border-gray-200 bg-white px-4 py-3 transition-colors hover:border-emerald-400"
              >
                <span className="block font-medium text-gray-900">
                  {product.displayName} Review
                </span>
                <span className="mt-0.5 block text-xs text-gray-500">
                  {getCategoryLabel(product.category)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
