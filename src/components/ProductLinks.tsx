/**
 * Server-rendered internal links to product review pages.
 *
 * Used on product pages (sibling reviews) and category pages (all reviews in
 * the category). Every href is hardcoded to the /us/en market via
 * getProductInternalUrl / getCategoryUrl so link equity consolidates onto the
 * US pages, and it is sourced from PRODUCT_CATALOG (which matches
 * PRODUCT_HIERARCHY) so the links always resolve to real, indexable routes.
 */
import Link from "next/link";
import {
  PRODUCT_CATALOG,
  getProductInternalUrl,
  getCategoryUrl,
  getCategoryLabel,
  type ProductCategory,
} from "@/lib/products-catalog";

export function ProductLinks({
  category,
  excludeSlug,
  heading,
}: {
  category: ProductCategory;
  /** Omit this product (e.g. the one currently being viewed). */
  excludeSlug?: string;
  heading?: string;
}) {
  const products = PRODUCT_CATALOG.filter(
    (p) => p.category === category && p.slug !== excludeSlug
  );
  if (products.length === 0) return null;

  const categoryLabel = getCategoryLabel(category);

  return (
    <section className="border-t border-gray-100 bg-gray-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">
          {heading ?? `More ${categoryLabel} reviews`}
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <li key={p.slug}>
              <Link
                href={getProductInternalUrl(p)}
                className="block rounded-lg border border-gray-200 bg-white px-4 py-3 font-medium text-gray-800 transition-colors hover:border-emerald-400 hover:text-emerald-700"
              >
                {p.displayName} Review
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Link
            href={getCategoryUrl(category)}
            className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:underline"
          >
            View all {categoryLabel} &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProductLinks;
