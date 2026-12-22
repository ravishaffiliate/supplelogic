import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Smile } from "lucide-react";

import { DENTAL_CLUSTERS } from "@/content/blog/dental";
import { getStaticPost } from "@/lib/static-blog";
import { LINK_BASE } from "@/lib/links";
import {
  PRODUCT_CATALOG,
  getCategoryUrl,
  getProductInternalUrl,
} from "@/lib/products-catalog";

const DENTAL_PRODUCTS = PRODUCT_CATALOG.filter(
  (p) => p.category === "dental-health-supplements"
);

/**
 * Blog-index hub for the dental series: topic clusters linking to every guide,
 * plus the dental-health product reviews and category page they feed into.
 */
export function DentalHub() {
  const categoryUrl = getCategoryUrl("dental-health-supplements");

  return (
    <section
      id="dental-health"
      className="scroll-mt-24 border-t border-stone-200 bg-gradient-to-b from-emerald-50/50 to-stone-50"
    >
      <div className="container mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-800">
              <Smile className="size-3.5" />
              Dental health hub
            </span>
            <h2 className="mt-4 font-serif text-3xl md:text-4xl font-semibold tracking-tight text-stone-900">
              25 evidence-based guides to gums, enamel &amp; breath
            </h2>
            <p className="mt-3 text-stone-600 leading-relaxed">
              Clear answers first, then the detail — with named strains,
              timelines and primary sources. Start with a topic, or jump straight
              to our dental supplement reviews.
            </p>
          </div>
          <Link
            href={categoryUrl}
            className="inline-flex items-center gap-1.5 rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            All dental supplements
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {/* Topic clusters */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DENTAL_CLUSTERS.map((cluster) => (
            <div
              key={cluster.name}
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
            >
              <h3 className="font-serif text-xl font-semibold text-stone-900">
                {cluster.name}
              </h3>
              <p className="mt-1 text-sm text-stone-500">{cluster.blurb}</p>
              <ul className="mt-4 space-y-2">
                {cluster.slugs.map((slug) => {
                  const p = getStaticPost(slug);
                  if (!p) return null;
                  return (
                    <li key={slug}>
                      <Link
                        href={`${LINK_BASE}/blog/${slug}`}
                        className="group flex items-start gap-2 text-sm text-stone-700 transition hover:text-emerald-800"
                      >
                        <ArrowRight className="mt-0.5 size-3.5 shrink-0 text-stone-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-700" />
                        <span>{p.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          {/* Product reviews card fills the sixth slot */}
          <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm md:col-span-2 lg:col-span-1">
            <h3 className="font-serif text-xl font-semibold text-stone-900">
              Dental supplement reviews
            </h3>
            <p className="mt-1 text-sm text-stone-500">
              Ingredients, format and label transparency, compared.
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {DENTAL_PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={getProductInternalUrl(p)}
                    className="group flex flex-col items-center rounded-xl border border-stone-200 bg-stone-50 p-3 text-center transition hover:border-emerald-300 hover:bg-white"
                  >
                    <div className="relative size-20">
                      {p.image ? (
                        <Image
                          src={p.image.src}
                          alt={p.displayName}
                          fill
                          sizes="80px"
                          className="object-contain transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <span className="flex size-full items-center justify-center font-serif text-2xl text-stone-400">
                          {p.displayName[0]}
                        </span>
                      )}
                    </div>
                    <span className="mt-2 text-sm font-semibold text-stone-900 group-hover:text-emerald-800">
                      {p.displayName}
                    </span>
                    <span className="text-[11px] text-emerald-700">
                      Read review →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
