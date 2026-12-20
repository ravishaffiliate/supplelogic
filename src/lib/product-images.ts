/**
 * Thin wrapper around the product catalog. Keeps the existing
 * getProductImage / getProductAccent imports stable, but resolves through
 * the canonical PRODUCT_CATALOG so image lookups, internal URLs, and
 * category links all share one source of truth.
 */

import {
  findProductByName,
  getProductAccent as _getProductAccent,
  type ProductImage,
} from "@/lib/products-catalog";

export type { ProductImage };

export function getProductImage(
  name: string | null | undefined
): ProductImage | null {
  const entry = findProductByName(name);
  return entry?.image ?? null;
}

export const getProductAccent = _getProductAccent;
