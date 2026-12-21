import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Calendar, Tag, Sparkles } from "lucide-react";

import { getAllPosts, type BlogListItem } from "@/lib/blog";
import { countryNamesByISO } from "@/lib/country";
import { SITE_ORIGIN, primaryHreflang, robotsFor } from "@/lib/seo";
import { LINK_BASE } from "@/lib/links";
import { DentalHub } from "@/components/blog/DentalHub";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; locale: string }>;
}): Promise<Metadata> {
  const { country, locale } = await params;
  const countryName =
    countryNamesByISO[country.toLowerCase() as keyof typeof countryNamesByISO] ??
    country.toUpperCase();

  const langMap = primaryHreflang((cty, lang) => `/${cty}/${lang}/blog`);

  return {
    title: `Blog | SuppleLogic ${countryName}`,
    description:
      "Research-backed supplement reviews, ingredient deep-dives, and wellness guides written for the SuppleLogic community.",
    metadataBase: new URL(SITE_ORIGIN),
    alternates: {
      canonical: `/${country}/${locale}/blog`,
      languages: langMap,
    },
    robots: robotsFor(country),
    openGraph: {
      title: `SuppleLogic Blog | ${countryName}`,
      description:
        "Research-backed supplement reviews, ingredient deep-dives, and wellness guides.",
      url: `${SITE_ORIGIN}/${country}/${locale}/blog`,
      type: "website",
    },
  };
}

function formatDate(iso: string | null) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(iso));
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ country: string; locale: string }>;
}) {
  const { country, locale } = await params;

  // Never let a slow/unreachable DB hang the request until nginx 504s. Cap the
  // fetch and degrade to the empty state instead — the real cause is logged.
  let posts: BlogListItem[] = [];
  try {
    posts = await Promise.race([
      getAllPosts(),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("getAllPosts timed out after 8s")), 8000)
      ),
    ]);
  } catch (err) {
    console.error("[blog] Failed to load posts:", err);
  }

  const featured = posts[0];
  const next = posts.slice(1, 3);
  const rest = posts.slice(3);

  // Pull a unique, ordered set of categories for the filter chips.
  const allCategories = Array.from(
    new Set(posts.flatMap((p) => p.categories))
  ).slice(0, 12);

  return (
    <main className="min-h-screen bg-stone-50">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-stone-200 bg-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,_var(--tw-gradient-stops))] from-emerald-100/60 via-emerald-50/30 to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-stone-300 to-transparent"
        />
        <div className="relative container mx-auto max-w-6xl px-4 py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 backdrop-blur px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-800">
              <Sparkles className="size-3.5" />
              The Journal
            </span>
            <h1 className="mt-7 font-serif text-5xl md:text-7xl font-semibold tracking-tight text-stone-900 leading-[1.05]">
              Stories, science &amp;{" "}
              <span className="italic text-emerald-700">supplement</span>{" "}
              insights
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg text-stone-600 leading-relaxed">
              Honest reviews, ingredient deep-dives, and wellness guides — written
              to help you make confident, informed decisions about your health.
            </p>
            {posts.length > 0 && (
              <div className="mt-8 flex items-center justify-center gap-6 text-xs uppercase tracking-[0.18em] text-stone-500">
                <span>
                  <span className="font-semibold text-stone-900">
                    {posts.length}
                  </span>{" "}
                  articles
                </span>
                <span className="size-1 rounded-full bg-stone-300" />
                <span>Updated weekly</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {posts.length === 0 ? (
        <section className="container mx-auto max-w-6xl px-4 py-20">
          <EmptyState />
        </section>
      ) : (
        <>
          {/* FEATURED */}
          {featured && (
            <section className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
              <FeaturedCard post={featured} country={country} locale={locale} />
            </section>
          )}

          {/* NEXT TWO */}
          {next.length > 0 && (
            <section className="container mx-auto max-w-6xl px-4 pb-14 md:pb-20">
              <div className="grid gap-8 md:grid-cols-2">
                {next.map((post) => (
                  <SecondaryCard
                    key={post.id}
                    post={post}
                    country={country}
                    locale={locale}
                  />
                ))}
              </div>
            </section>
          )}

          {/* DENTAL HEALTH HUB — topic clusters + dental product reviews */}
          <DentalHub />

          {/* CATEGORY FILTER + GRID */}
          {rest.length > 0 && (
            <section className="border-t border-stone-200 bg-white">
              <div className="container mx-auto max-w-6xl px-4 py-16 md:py-20">
                <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                      The Library
                    </p>
                    <h2 className="mt-3 font-serif text-3xl md:text-4xl font-semibold tracking-tight text-stone-900">
                      Latest articles
                    </h2>
                    <p className="mt-2 text-sm text-stone-500">
                      {rest.length} more {rest.length === 1 ? "article" : "articles"}{" "}
                      in the archive
                    </p>
                  </div>
                  {allCategories.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {allCategories.map((c) => (
                        <span
                          key={c}
                          className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {rest.map((post) => (
                    <ArticleCard
                      key={post.id}
                      post={post}
                      country={country}
                      locale={locale}
                    />
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* CTA */}
          <NewsletterCTA />
        </>
      )}
    </main>
  );
}

function EmptyState() {
  return (
    <div className="mx-auto max-w-md text-center py-24">
      <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-stone-100">
        <Tag className="size-7 text-stone-500" />
      </div>
      <h3 className="font-serif text-2xl font-semibold text-stone-900">
        No posts yet
      </h3>
      <p className="mt-2 text-stone-600">
        Our editors are crafting the first stories. Check back shortly.
      </p>
    </div>
  );
}

function FeaturedCard({
  post,
  country,
  locale,
}: {
  post: BlogListItem;
  country: string;
  locale: string;
}) {
  return (
    <Link
      href={`${LINK_BASE}/blog/${post.slug}`}
      className="group grid gap-10 md:grid-cols-12 items-center"
    >
      <div className="md:col-span-7 relative aspect-[16/10] overflow-hidden rounded-3xl bg-stone-100 ring-1 ring-stone-200 shadow-lg shadow-stone-900/5">
        {post.cover_image?.url ? (
          <Image
            src={post.cover_image.url}
            alt={post.cover_image.alt || post.title}
            fill
            sizes="(min-width: 768px) 58vw, 100vw"
            className="object-cover transition duration-1000 group-hover:scale-[1.04]"
            priority
          />
        ) : (
          <PlaceholderCover label={post.title} />
        )}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-stone-900/30 via-transparent to-transparent opacity-0 transition group-hover:opacity-100"
        />
        <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-800 shadow-sm backdrop-blur">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Featured
        </span>
      </div>

      <div className="md:col-span-5">
        {post.categories.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {post.categories.slice(0, 3).map((c) => (
              <span
                key={c}
                className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-800"
              >
                {c}
              </span>
            ))}
          </div>
        )}
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.1] tracking-tight text-stone-900 transition group-hover:text-emerald-800">
          {post.title}
        </h2>
        <p className="mt-5 line-clamp-4 text-stone-600 leading-relaxed text-base md:text-lg">
          {post.meta_description}
        </p>
        <div className="mt-7 flex items-center gap-5 text-sm text-stone-500">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-4" />
            {formatDate(post.published_at ?? post.created_at)}
          </span>
          {post.reading_time && (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" />
              {post.reading_time}
            </span>
          )}
        </div>
        <span className="mt-7 inline-flex items-center gap-1.5 rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white transition group-hover:bg-emerald-700">
          Read article
          <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

function SecondaryCard({
  post,
  country,
  locale,
}: {
  post: BlogListItem;
  country: string;
  locale: string;
}) {
  return (
    <Link
      href={`${LINK_BASE}/blog/${post.slug}`}
      className="group grid gap-5 sm:grid-cols-5 items-center rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:shadow-md hover:border-stone-300"
    >
      <div className="sm:col-span-2 relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-100">
        {post.cover_image?.url ? (
          <Image
            src={post.cover_image.url}
            alt={post.cover_image.alt || post.title}
            fill
            sizes="(min-width: 768px) 25vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-[1.05]"
          />
        ) : (
          <PlaceholderCover label={post.title} small />
        )}
      </div>
      <div className="sm:col-span-3">
        {post.categories.length > 0 && (
          <span className="mb-2 inline-flex rounded-full bg-stone-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-700">
            {post.categories[0]}
          </span>
        )}
        <h3 className="font-serif text-xl font-semibold leading-snug text-stone-900 transition group-hover:text-emerald-700 line-clamp-2">
          {post.title}
        </h3>
        <p className="mt-2 text-sm text-stone-600 leading-relaxed line-clamp-2">
          {post.meta_description}
        </p>
        <div className="mt-3 flex items-center gap-4 text-xs text-stone-500">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-3.5" />
            {formatDate(post.published_at ?? post.created_at)}
          </span>
          {post.reading_time && (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" />
              {post.reading_time}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

function ArticleCard({
  post,
  country,
  locale,
}: {
  post: BlogListItem;
  country: string;
  locale: string;
}) {
  return (
    <Link
      href={`${LINK_BASE}/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-xl hover:ring-stone-300"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
        {post.cover_image?.url ? (
          <Image
            src={post.cover_image.url}
            alt={post.cover_image.alt || post.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <PlaceholderCover label={post.title} />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        {post.categories.length > 0 && (
          <span className="mb-3 inline-flex w-fit rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-800">
            {post.categories[0]}
          </span>
        )}
        <h3 className="font-serif text-xl font-semibold leading-snug text-stone-900 transition group-hover:text-emerald-700 line-clamp-2">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-stone-600 leading-relaxed">
          {post.meta_description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-5 text-xs text-stone-500">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-3.5" />
            {formatDate(post.published_at ?? post.created_at)}
          </span>
          {post.reading_time && (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" />
              {post.reading_time}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

function PlaceholderCover({
  label,
  small = false,
}: {
  label: string;
  small?: boolean;
}) {
  const initials = label
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return (
    <div className="flex size-full items-center justify-center bg-gradient-to-br from-emerald-50 via-stone-50 to-amber-50">
      <span
        className={`font-serif text-stone-400 ${
          small ? "text-2xl" : "text-4xl"
        }`}
      >
        {initials || "S"}
      </span>
    </div>
  );
}

function NewsletterCTA() {
  return (
    <section className="border-t border-stone-200 bg-stone-900 text-white">
      <div className="container mx-auto max-w-4xl px-4 py-20 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
          <Sparkles className="size-3.5" />
          Stay informed
        </span>
        <h2 className="mt-6 font-serif text-3xl md:text-5xl font-semibold tracking-tight">
          Better wellness decisions, in your inbox.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-stone-300 leading-relaxed">
          Join thousands of readers getting our latest reviews, ingredient
          breakdowns, and wellness guides. No spam — unsubscribe any time.
        </p>
        <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            placeholder="you@example.com"
            className="h-12 flex-1 rounded-full border border-white/15 bg-white/5 px-5 text-sm text-white placeholder:text-stone-400 outline-none focus:border-emerald-400 focus:bg-white/10"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-500 px-6 h-12 text-sm font-semibold text-stone-900 transition hover:bg-emerald-400"
          >
            Subscribe
            <ArrowRight className="size-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
