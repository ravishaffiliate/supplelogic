// components/Footer.tsx
"use client"

import { Separator } from "@/components/ui/separator"
import Logo from "../Logo/logo"
import Link from "next/link"
import LanguageSwitcher from "./LanguageSwitcher"
import { LINK_BASE } from "@/lib/links"
import { CONTACT_EMAIL } from "@/lib/links"
import {
  PRODUCT_CATALOG,
  getProductInternalUrl,
  getCategoryUrl,
  getCategoryLabel,
  type ProductCategory,
} from "@/lib/products-catalog"

// Order of the product-review directory rendered in the footer. PRODUCT_CATALOG
// is the single source of truth for slugs/categories (it matches
// PRODUCT_HIERARCHY), so every generated URL resolves to a real product page.
const FOOTER_PRODUCT_CATEGORIES: ProductCategory[] = [
  "weight-loss-supplements",
  "dental-health-supplements",
  "dietary-supplements",
]

interface FooterProps {
  translations: any;
  country: string;
  locale: string;
}

export function Footer({ translations, country, locale }: FooterProps) {
  const t = translations
  // Internal nav links are pinned to the US/EN market on every country.
  const basePath = LINK_BASE
  const contactLabel = t.footer?.contactUs || (locale === "es" ? "Contacto" : "Contact Us")

  return (
    <footer className="bg-gradient-to-r from-emerald-50 to-teal-50 text-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* 1. Logo & Description */}
          <div className="space-y-4">
            <Link href={basePath}>
              <Logo />
            </Link>
            <p className="text-sm text-gray-600">{t.footer.description}</p>
          </div>

          {/* 2. Quick Links */}
          <div className="space-y-4">
            <span className="font-sans font-semibold text-gray-800">{t.footer.quickLinks}</span>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={basePath} className="text-gray-600 hover:text-emerald-600 transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href={`${basePath}/weight-loss-supplements`} className="text-gray-600 hover:text-emerald-600 transition-colors">
                  {t.categories.weightLoss}
                </Link>
              </li>
              <li>
                <Link href={`${basePath}/dental-health-supplements`} className="text-gray-600 hover:text-emerald-600 transition-colors">
                  {t.nav.dentalHealth}
                </Link>
              </li>
              <li>
                <Link href={`${basePath}/dietary-supplements`} className="text-gray-600 hover:text-emerald-600 transition-colors">
                  {t.nav.dietary}
                </Link>
              </li>
              <li>
                <Link href={`${basePath}/reviews`} className="text-gray-600 hover:text-emerald-600 transition-colors">
                  {t.nav.reviews}
                </Link>
              </li>
              <li>
                <Link href={`${basePath}/blog`} className="text-gray-600 hover:text-emerald-600 transition-colors">
                  {t.nav.blog}
                </Link>
              </li>
              <li>
                <Link href={`${basePath}/about`} className="text-gray-600 hover:text-emerald-600 transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href={`${basePath}/contact`} className="text-gray-600 hover:text-emerald-600 transition-colors">
                  {contactLabel}
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Legal Links */}
          <div className="space-y-4">
            <span className="font-sans font-semibold text-gray-800">{t.footer.legal}</span>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`${basePath}/terms`} className="text-gray-600 hover:text-emerald-600 transition-colors">
                  {t.footer.termsOfService}
                </Link>
              </li>
              <li>
                <Link href={`${basePath}/privacy`} className="text-gray-600 hover:text-emerald-600 transition-colors">
                  {t.footer.privacyPolicy}
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. Language Switcher */}
          <div className="space-y-4">
            {/* <h4 className="font-sans font-semibold text-gray-800">{t.footer.contactUs}</h4> */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <LanguageSwitcher />
              </div>
              <a href={`mailto:${CONTACT_EMAIL}`} className="block text-gray-600 hover:text-emerald-600 transition-colors">
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

        </div>

        {/* Product review directory — internal links to EVERY product page,
            shown on every page and hardcoded to the /us/en market so those
            pages consolidate authority. Sourced from PRODUCT_CATALOG so the
            URLs always match real, indexable product routes. */}
        <div className="mt-12 border-t border-emerald-200/70 pt-10">
          <span className="font-sans font-semibold text-gray-800">
            {t.footer?.popularReviews || "Popular Supplement Reviews"}
          </span>
          <div className="mt-5 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {FOOTER_PRODUCT_CATEGORIES.map((cat) => {
              const products = PRODUCT_CATALOG.filter((p) => p.category === cat)
              if (products.length === 0) return null
              return (
                <div key={cat} className="space-y-3">
                  <Link
                    href={getCategoryUrl(cat)}
                    className="block text-sm font-semibold text-gray-700 hover:text-emerald-600 transition-colors"
                  >
                    {getCategoryLabel(cat)}
                  </Link>
                  <ul className="space-y-2 text-sm">
                    {products.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={getProductInternalUrl(p)}
                          className="text-gray-600 hover:text-emerald-600 transition-colors"
                        >
                          {p.displayName} Review
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>

        {/* === Centered + Bold Disclosure - Recommended placement === */}
        <div className="mt-10 mb-6 text-center px-4 max-w-5xl mx-auto">
          <p className="text-sm text-gray-700 font-semibold leading-relaxed">
            <strong className="text-gray-800">Disclosure:</strong>{' '}
            {t.footer.Disclosure}
          </p>
        </div>

        <Separator className="my-8 bg-emerald-200/70" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <p>
            © {new Date().getFullYear()} SuppleLogic. {t.footer.allRightsReserved}
          </p>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link href={`${basePath}/terms`} className="hover:text-emerald-600 transition-colors">
              {t.footer.termsOfService}
            </Link>
            <Link href={`${basePath}/privacy`} className="hover:text-emerald-600 transition-colors">
              {t.footer.privacyPolicy}
            </Link>
            {/* There is no /faq route — that link 404'd on every page (a site-wide
                "Not found (404)" in Search Console). The FAQ content lives in the
                About page accordion, so point it there. */}
            <Link href={`${basePath}/about`} className="hover:text-emerald-600 transition-colors">
              {t.footer.faq}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer