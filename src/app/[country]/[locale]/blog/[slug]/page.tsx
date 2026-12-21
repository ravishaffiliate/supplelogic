import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Link as LinkIcon,
  Tag,
  ShoppingBag,
  ShieldCheck,
  HelpCircle,
  BookOpenCheck,
} from "lucide-react";

import {
  getPostBySlug,
  getRelatedPosts,
  type BlogListItem,
  type BlogPostFull,
} from "@/lib/blog";
import { countryNamesByISO } from "@/lib/country";
import { SITE_ORIGIN, primaryHreflang, robotsFor } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { LINK_BASE } from "@/lib/links";
import {
  findProductByName,
  getProductInternalUrl,
  getCategoryUrl,
  getCategoryLabel,
  getProductAccent,
} from "@/lib/products-catalog";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import {
  TableOfContents,
  type TocItem,
} from "@/components/blog/TableOfContents";
import { ShareButtons } from "@/components/blog/ShareButtons";

export const revalidate = 60;

// Cap any DB read so a slow/cold database degrades to a clean 404 instead of
// hanging until the platform returns a 504 — those timeouts were surfacing as
// "Server error (5xx)" for crawled blog URLs. Mirrors the guard already on the
// blog index page.
function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms)
    ),
  ]);
}

// Resolve a post without ever letting a DB error/hang reach the platform as a
// 5xx. A genuine miss and a transient failure both return null → the caller
// renders a 404 (self-healing once unstable_cache warms up), never a 504.
async function loadPost(slug: string): Promise<BlogPostFull | null> {
  try {
    return await withTimeout(getPostBySlug(slug), 8000, "getPostBySlug");
  } catch (err) {
    console.error("[blog] Failed to load post:", err);
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; locale: string; slug: string }>;
}): Promise<Metadata> {
  const { country, locale, slug } = await params;
  const post = await loadPost(slug);

  if (!post) {
    // Missing post (or a transient DB failure) → page renders a 404; keep it
    // out of the index either way.
    return {
      title: "Article Not Found | SuppleLogic",
      robots: { index: false, follow: false },
    };
  }

  const countryName =
    countryNamesByISO[country.toLowerCase() as keyof typeof countryNamesByISO] ??
    country.toUpperCase();

  const langMap = primaryHreflang((cty, lang) => `/${cty}/${lang}/blog/${slug}`);

  const ogImage = post.cover_image?.url;
  const publishedISO = post.published_at ?? post.created_at;

  return {
    title: `${post.title} | SuppleLogic ${countryName}`,
    description: post.meta_description,
    keywords: post.keywords,
    metadataBase: new URL(SITE_ORIGIN),
    alternates: {
      canonical: `/${country}/${locale}/blog/${slug}`,
      languages: langMap,
    },
    robots: robotsFor(country),
    openGraph: {
      title: post.title,
      description: post.meta_description,
      url: `${SITE_ORIGIN}/${country}/${locale}/blog/${slug}`,
      type: "article",
      publishedTime: publishedISO,
      images: ogImage
        ? [
            {
              url: ogImage,
              width: 1200,
              height: 630,
              alt: post.cover_image?.alt ?? post.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.meta_description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

function formatDate(iso: string | null) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}

function rewriteInternalLinks(
  html: string,
  country: string,
  locale: string
): string {
  return html.replace(
    /href=(["'])\/?blog\/([^"']+)\1/gi,
    (_match, quote: string, slug: string) =>
      `href=${quote}${LINK_BASE}/blog/${slug}${quote}`
  );
}

function sectionAnchorId(sectionId: number): string {
  return `section-${sectionId}`;
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ country: string; locale: string; slug: string }>;
}) {
  const { country, locale, slug } = await params;
  const post = await loadPost(slug);

  if (!post) notFound();

  // Related posts are decorative — a slow/failed query must never 5xx the
  // article. Time-box it and degrade to an empty list.
  let related: BlogListItem[] = [];
  try {
    related = await withTimeout(
      getRelatedPosts(post.slug, post.categories, 3),
      5000,
      "getRelatedPosts"
    );
  } catch (err) {
    console.error("[blog] Failed to load related posts:", err);
  }
  const publishedISO = post.published_at ?? post.created_at;
  const canonicalUrl = `${SITE_ORIGIN}/${country}/${locale}/blog/${post.slug}`;

  const tocItems: TocItem[] = post.sections
    .filter((s) => s.heading && s.heading.trim().length > 0)
    .map((s) => ({
      id: sectionAnchorId(s.id),
      label: s.heading,
    }));

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.meta_description,
    datePublished: publishedISO,
    dateModified: post.created_at,
    image: post.cover_image?.url || undefined,
    author: { "@type": "Organization", name: "SuppleLogic" },
    publisher: {
      "@type": "Organization",
      name: "SuppleLogic",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_ORIGIN}/favicon.ico`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    keywords: post.keywords.join(", "),
  };

  const faqs = post.faqs ?? [];
  const faqSchema =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;
  if (faqs.length > 0) {
    tocItems.push({ id: "faq", label: "Frequently asked questions" });
  }

  const breadcrumb = breadcrumbSchema([
    { name: "Home", path: `/${country}/${locale}` },
    { name: "Blog", path: `/${country}/${locale}/blog` },
    { name: post.title, path: `/${country}/${locale}/blog/${post.slug}` },
  ]);

  return (
    <>
      <ReadingProgress />

      <main className="bg-stone-50">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
        />
        {faqSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          />
        )}

        {/* HERO */}
        <header className="relative overflow-hidden border-b border-stone-200 bg-white">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,_var(--tw-gradient-stops))] from-emerald-100/50 via-emerald-50/20 to-transparent"
          />

          <div className="relative container mx-auto max-w-4xl px-4 pt-10 pb-12 md:pt-14 md:pb-16">
            <Link
              href={`${LINK_BASE}/blog`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-500 transition hover:text-emerald-700"
            >
              <ArrowLeft className="size-4" />
              Back to all articles
            </Link>

            {post.categories.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2">
                {post.categories.map((c) => (
                  <span
                    key={c}
                    className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-800"
                  >
                    {c}
                  </span>
                ))}
              </div>
            )}

            <h1 className="mt-6 font-serif text-3xl md:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-stone-900">
              {post.title}
            </h1>

            <p className="mt-6 text-lg md:text-xl text-stone-600 leading-relaxed">
              {post.meta_description}
            </p>

            {/* Author / meta strip */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-stone-200 pt-6">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 text-sm font-semibold text-white shadow-sm">
                  S
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-stone-900">SuppleLogic Editors</p>
                  <p className="text-stone-500 text-xs">
                    Research-backed wellness content
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-block h-8 w-px bg-stone-200" />
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-stone-500">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="size-4" />
                  {formatDate(publishedISO)}
                </span>
                {post.reading_time && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-4" />
                    {post.reading_time}
                  </span>
                )}
              </div>
              <div className="ml-auto hidden md:block">
                <ShareButtons url={canonicalUrl} title={post.title} variant="row" />
              </div>
            </div>
          </div>
        </header>

        {/* COVER IMAGE */}
        {post.cover_image?.url && (
          <div className="container mx-auto max-w-5xl px-4 -mt-6 md:-mt-10">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-2xl shadow-stone-900/10">
              <Image
                src={post.cover_image.url}
                alt={post.cover_image.alt || post.title}
                fill
                sizes="(min-width: 1024px) 960px, 100vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        )}

        {/* MAIN BODY — 3 col layout: share rail | content | TOC */}
        <article className="container mx-auto max-w-7xl px-4 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-[64px_minmax(0,1fr)_240px] gap-8 lg:gap-12">
            {/* Share rail (desktop only) */}
            <div className="lg:pt-2">
              <ShareButtons url={canonicalUrl} title={post.title} variant="rail" />
            </div>

            {/* Article content */}
            <div className="min-w-0 mx-auto w-full max-w-3xl lg:max-w-none">
              {/* Mobile TOC (lg:hidden) */}
              <TableOfContents items={tocItems} variant="mobile" />

              <ProseBody post={post} country={country} locale={locale} />

              {faqs.length > 0 && <FaqBlock faqs={faqs} />}

              {faqs.length > 0 && <ReviewMethodBlock />}

              {/* Inline products */}
              {post.products.length > 0 && (
                <ProductsBlock
                  products={post.products}
                  country={country}
                  locale={locale}
                />
              )}

              {/* Tags */}
              {post.keywords.length > 0 && (
                <div className="mt-14 flex flex-wrap items-center gap-2 border-t border-stone-200 pt-8">
                  <Tag className="size-4 text-stone-400" />
                  {post.keywords.map((k) => (
                    <span
                      key={k}
                      className="rounded-full bg-stone-100 px-3 py-1 text-xs text-stone-700"
                    >
                      {k}
                    </span>
                  ))}
                </div>
              )}

              {/* Internal links */}
              {post.internal_links.length > 0 && (
                <RelatedReadingBlock
                  links={post.internal_links}
                  country={country}
                  locale={locale}
                />
              )}

              {/* Bottom share + back to top */}
              <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-stone-200 bg-white p-6">
                <div>
                  <p className="font-serif text-lg font-semibold text-stone-900">
                    Found this article useful?
                  </p>
                  <p className="text-sm text-stone-600">
                    Share it with someone who&apos;d benefit.
                  </p>
                </div>
                <ShareButtons
                  url={canonicalUrl}
                  title={post.title}
                  variant="row"
                />
              </div>
            </div>

            {/* Desktop TOC (right rail, lg+) */}
            <div className="hidden lg:block">
              <TableOfContents items={tocItems} variant="desktop" />
            </div>
          </div>
        </article>

        {/* RELATED */}
        {related.length > 0 && (
          <section className="border-t border-stone-200 bg-white">
            <div className="container mx-auto max-w-6xl px-4 py-16 md:py-20">
              <div className="mb-10 flex items-end justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                    Continue reading
                  </p>
                  <h2 className="mt-3 font-serif text-2xl md:text-3xl font-semibold tracking-tight text-stone-900">
                    More from the journal
                  </h2>
                </div>
                <Link
                  href={`${LINK_BASE}/blog`}
                  className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-emerald-700 hover:underline"
                >
                  View all
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((r) => (
                  <RelatedCard
                    key={r.id}
                    post={r}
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
      </main>
    </>
  );
}

function ProseBody({
  post,
  country,
  locale,
}: {
  post: BlogPostFull;
  country: string;
  locale: string;
}) {
  return (
    <div
      className="
        prose prose-stone max-w-none
        prose-headings:font-serif prose-headings:tracking-tight prose-headings:text-stone-900
        prose-h2:mt-12 prose-h2:mb-5 prose-h2:text-3xl md:prose-h2:text-4xl prose-h2:font-semibold prose-h2:leading-tight
        prose-h3:mt-10 prose-h3:mb-3 prose-h3:text-2xl prose-h3:font-semibold
        prose-p:text-stone-700 prose-p:leading-[1.85] prose-p:text-[1.05rem]
        prose-a:text-emerald-700 prose-a:no-underline hover:prose-a:underline prose-a:font-medium
        prose-strong:text-stone-900
        prose-blockquote:border-l-4 prose-blockquote:border-l-emerald-500 prose-blockquote:bg-emerald-50/40 prose-blockquote:rounded-r-xl prose-blockquote:py-2 prose-blockquote:pl-6 prose-blockquote:pr-5 prose-blockquote:not-italic prose-blockquote:text-stone-800 prose-blockquote:font-serif prose-blockquote:text-lg
        prose-li:marker:text-emerald-600 prose-li:my-1
        prose-ul:my-5 prose-ol:my-5
        prose-img:rounded-xl prose-img:shadow-sm prose-img:border prose-img:border-stone-200
        prose-hr:border-stone-200 prose-hr:my-12
        prose-table:my-8 prose-table:text-sm prose-thead:border-stone-300
        prose-th:bg-stone-100 prose-th:px-3 prose-th:py-2 prose-th:text-left prose-th:font-semibold prose-th:text-stone-900
        prose-td:px-3 prose-td:py-2 prose-td:align-top prose-td:text-stone-700
        prose-code:rounded prose-code:bg-stone-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:text-stone-800 prose-code:before:content-none prose-code:after:content-none
        [&_section:first-of-type_p:first-of-type]:first-letter:font-serif
        [&_section:first-of-type_p:first-of-type]:first-letter:text-7xl
        [&_section:first-of-type_p:first-of-type]:first-letter:font-semibold
        [&_section:first-of-type_p:first-of-type]:first-letter:float-left
        [&_section:first-of-type_p:first-of-type]:first-letter:mr-3
        [&_section:first-of-type_p:first-of-type]:first-letter:mt-1
        [&_section:first-of-type_p:first-of-type]:first-letter:leading-[0.9]
        [&_section:first-of-type_p:first-of-type]:first-letter:text-emerald-800
      "
    >
      {post.sections.map((section) => (
        <section
          key={section.id}
          id={`section-${section.id}`}
          className="scroll-mt-24"
        >
          {section.heading && <h2>{section.heading}</h2>}
          <div
            dangerouslySetInnerHTML={{
              __html: rewriteInternalLinks(
                section.content_html,
                country,
                locale
              ),
            }}
          />
          {section.images.length > 0 && (
            <div className="not-prose my-8 grid gap-4 sm:grid-cols-2">
              {section.images
                .filter((img) => img.url)
                .map((img) => (
                  <figure
                    key={img.id}
                    className="overflow-hidden rounded-xl border border-stone-200 bg-stone-50"
                  >
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={img.url}
                        alt={img.alt_text || ""}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    {img.alt_text && (
                      <figcaption className="px-3 py-2 text-xs text-stone-500">
                        {img.alt_text}
                      </figcaption>
                    )}
                  </figure>
                ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

function FaqBlock({ faqs }: { faqs: NonNullable<BlogPostFull["faqs"]> }) {
  return (
    <section
      id="faq"
      className="not-prose mt-16 scroll-mt-24 rounded-2xl border border-stone-200 bg-white p-6 md:p-8 shadow-sm"
    >
      <h2 className="flex items-center gap-2 font-serif text-2xl md:text-3xl font-semibold text-stone-900">
        <HelpCircle className="size-5 text-emerald-700" />
        Frequently asked questions
      </h2>
      <div className="mt-6 divide-y divide-stone-200">
        {faqs.map((f) => (
          <details key={f.question} className="group py-4" open>
            <summary className="cursor-pointer list-none font-semibold text-stone-900 marker:hidden">
              <span className="mr-2 text-emerald-700 group-open:hidden">+</span>
              <span className="mr-2 hidden text-emerald-700 group-open:inline">−</span>
              {f.question}
            </summary>
            <p className="mt-2 text-[0.98rem] leading-relaxed text-stone-700">
              {f.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

function ReviewMethodBlock() {
  return (
    <aside className="not-prose mt-10 rounded-2xl border border-amber-200 bg-amber-50/60 p-6 text-sm leading-relaxed text-stone-700">
      <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-stone-900">
        <BookOpenCheck className="size-4 text-amber-700" />
        How we researched this article
      </h2>
      <p className="mt-2">
        SuppleLogic editors build each guide from primary sources — peer-reviewed
        studies indexed on PubMed, American Dental Association (ADA) guidance,
        the National Institute of Dental and Craniofacial Research (NIDCR) and
        U.S. FDA documentation — and link to them in the text. Product mentions
        are affiliate links: we may earn a commission at no extra cost to you,
        and that never changes what the evidence says.
      </p>
      <p className="mt-2">
        <strong className="text-stone-900">Medical disclaimer:</strong> this
        content is educational and is not a substitute for diagnosis or
        treatment by a dentist or physician. Supplements are not intended to
        diagnose, treat, cure or prevent any disease. See a dental professional
        for bleeding that lasts more than two weeks, loose teeth, swelling or
        pain.
      </p>
    </aside>
  );
}

function ProductsBlock({
  products,
  country,
  locale,
}: {
  products: BlogPostFull["products"];
  country: string;
  locale: string;
}) {
  return (
    <aside className="not-prose mt-16 rounded-3xl border border-stone-200 bg-gradient-to-br from-emerald-50/50 via-white to-amber-50/40 p-7 md:p-10 shadow-sm">
      <div className="flex items-start justify-between gap-6 flex-wrap">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-800 backdrop-blur">
            <ShoppingBag className="size-3.5" />
            Featured products
          </span>
          <h2 className="mt-3 font-serif text-2xl md:text-3xl font-semibold text-stone-900">
            Products mentioned in this article
          </h2>
          <p className="mt-1 max-w-xl text-sm text-stone-600">
            Curated picks referenced above. Click through to read our full
            review, or visit the official site to buy.
          </p>
        </div>
        <div className="hidden md:flex items-center gap-1.5 text-xs text-stone-500">
          <ShieldCheck className="size-4 text-emerald-700" />
          Verified vendors
        </div>
      </div>

      <ul className="mt-7 grid gap-5 sm:grid-cols-2">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            country={country}
            locale={locale}
          />
        ))}
      </ul>
    </aside>
  );
}

function ProductCard({
  product: p,
  country,
  locale,
}: {
  product: BlogPostFull["products"][number];
  country: string;
  locale: string;
}) {
  const entry = findProductByName(p.name);
  const accent = getProductAccent(p.name);
  const image = entry?.image ?? null;

  const internalProductUrl = entry
    ? getProductInternalUrl(entry, country, locale)
    : null;
  const categoryUrl = entry ? getCategoryUrl(entry.category, country, locale) : null;
  const categoryLabel = entry ? getCategoryLabel(entry.category) : null;
  const displayName = entry?.displayName ?? p.name;

  // Image area links to the internal product page when available; otherwise
  // it falls back to the affiliate URL so the click is never wasted.
  const imageHrefIsInternal = Boolean(internalProductUrl);
  const imageHref = internalProductUrl ?? p.url ?? null;

  return (
    <li>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:border-emerald-300 hover:shadow-lg">
        {/* Image — always a link when we have somewhere to send the user */}
        {imageHref ? (
          imageHrefIsInternal ? (
            <Link
              href={imageHref}
              className={`relative aspect-[5/3] overflow-hidden bg-gradient-to-br ${accent}`}
              aria-label={`Read our review of ${displayName}`}
            >
              <ProductImageContent image={image} name={displayName} />
            </Link>
          ) : (
            <a
              href={imageHref}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className={`relative aspect-[5/3] overflow-hidden bg-gradient-to-br ${accent}`}
              aria-label={`Visit the official site for ${displayName}`}
            >
              <ProductImageContent image={image} name={displayName} />
            </a>
          )
        ) : (
          <div
            className={`relative aspect-[5/3] overflow-hidden bg-gradient-to-br ${accent}`}
          >
            <ProductImageContent image={image} name={displayName} />
          </div>
        )}

        <div className="flex flex-1 flex-col p-5">
          {/* Category chip → category page */}
          {categoryUrl && categoryLabel && (
            <Link
              href={categoryUrl}
              className="mb-3 inline-flex w-fit items-center rounded-full bg-stone-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-700 transition hover:bg-emerald-100 hover:text-emerald-800"
            >
              {categoryLabel}
            </Link>
          )}

          {/* Title → internal product page */}
          {internalProductUrl ? (
            <Link
              href={internalProductUrl}
              className="font-serif text-lg font-semibold leading-snug text-stone-900 transition hover:text-emerald-700"
            >
              {displayName}
            </Link>
          ) : (
            <h3 className="font-serif text-lg font-semibold leading-snug text-stone-900">
              {displayName}
            </h3>
          )}

          {p.description && (
            <p className="mt-2 line-clamp-3 text-sm text-stone-600 leading-relaxed">
              {p.description}
            </p>
          )}

          <div className="mt-auto pt-4">
            {p.price && (
              <span className="block text-base font-semibold text-stone-900">
                {p.price}
              </span>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {internalProductUrl && (
                <Link
                  href={internalProductUrl}
                  className="inline-flex items-center gap-1 rounded-full border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-800 transition hover:border-emerald-500 hover:text-emerald-800"
                >
                  Read review
                  <ArrowRight className="size-3.5" />
                </Link>
              )}
              {p.url && (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex items-center gap-1 rounded-full bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                >
                  Buy now
                  <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </li>
  );
}

function ProductImageContent({
  image,
  name,
}: {
  image: { src: string; width: number; height: number } | null;
  name: string;
}) {
  if (image) {
    return (
      <Image
        src={image.src}
        alt={name}
        fill
        sizes="(min-width: 768px) 30vw, 100vw"
        className="object-contain p-6 transition duration-700 group-hover:scale-[1.06]"
      />
    );
  }
  return (
    <div className="flex size-full items-center justify-center">
      <span className="font-serif text-3xl text-stone-500">
        {(name?.[0] ?? "?").toUpperCase()}
      </span>
    </div>
  );
}

function RelatedReadingBlock({
  links,
  country,
  locale,
}: {
  links: BlogPostFull["internal_links"];
  country: string;
  locale: string;
}) {
  return (
    <aside className="mt-12 rounded-2xl border border-stone-200 bg-white p-6 md:p-8 shadow-sm">
      <h2 className="flex items-center gap-2 font-serif text-xl font-semibold text-stone-900">
        <LinkIcon className="size-4 text-emerald-700" />
        Related reading
      </h2>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {links.map((l, i) => (
          <li key={`${l.target_slug}-${i}`}>
            <Link
              href={`${LINK_BASE}/blog/${l.target_slug}`}
              className="group flex items-center gap-2 rounded-lg border border-transparent px-3 py-2 text-sm text-stone-700 transition hover:border-stone-200 hover:bg-stone-50 hover:text-emerald-800"
            >
              <ArrowRight className="size-3.5 text-stone-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-700" />
              <span>{l.anchor_text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function RelatedCard({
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
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-gradient-to-br from-emerald-50 via-stone-50 to-amber-50">
            <span className="font-serif text-xl text-stone-400">
              SuppleLogic
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {post.categories.length > 0 && (
          <span className="mb-2 inline-flex w-fit rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-800">
            {post.categories[0]}
          </span>
        )}
        <h3 className="font-serif text-lg font-semibold leading-snug text-stone-900 transition group-hover:text-emerald-700 line-clamp-2">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-stone-600">
          {post.meta_description}
        </p>
        <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
          Read article
          <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

function NewsletterCTA() {
  return (
    <section className="border-t border-stone-200 bg-stone-900 text-white">
      <div className="container mx-auto max-w-4xl px-4 py-20 text-center">
        <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight">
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
