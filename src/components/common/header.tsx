// components/Header.tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import LanguageSwitcher from "./LanguageSwitcher"
import Logo from "../Logo/logo"
import { LINK_BASE } from "@/lib/links"

type HeaderProps = {
  country: string
  locale: string
  translations: any
}

const Header = ({ country, locale, translations }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const t = translations
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href={`${LINK_BASE}`} className="cursor-pointer">
              <Logo />
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href={`${LINK_BASE}`}
              className="text-gray-700 hover:text-emerald-600 transition-colors font-medium"
            >
              {t.nav.home}
            </Link>

            <Link
              href={`${LINK_BASE}/weight-loss-supplements`}
              className="text-gray-700 hover:text-emerald-600 font-medium"
            >
              {t.categories.weightLoss}
            </Link> <Link
              href={`${LINK_BASE}/dental-health-supplements`}
              className="text-gray-700 hover:text-emerald-600 font-medium"
            >
              {t.nav.dentalHealth}
            </Link>

            <Link
              href={`${LINK_BASE}/dietary-supplements`}
              className="text-gray-700 hover:text-emerald-600 font-medium"
            >
              {t.nav.dietary}
            </Link>

            {/* <Link
              href={`${LINK_BASE}/energy-supplements`}
              className="text-gray-700 hover:text-emerald-600 font-medium"
            >
              {t.categories.energy}
            </Link> */}

            {/* <Link
              href={`${LINK_BASE}#categories`}
              className="text-gray-700 hover:text-emerald-600 font-medium"
            >
              {t.categories.wellness}
            </Link> */}

            <Link
              href={`${LINK_BASE}/reviews`}
              className="text-gray-700 hover:text-emerald-600 font-medium"
            >
              {t.nav.reviews}
            </Link>
            <Link
              href={`${LINK_BASE}/blog`}
              className="text-gray-700 hover:text-emerald-600 font-medium"
            >
              {t.nav.blog}
            </Link>
            <Link
              href={`${LINK_BASE}/about`}
              className="text-gray-700 hover:text-emerald-600 font-medium"
            >
              {t.nav.about}
            </Link>
          </nav>

          {/* Right section */}
          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            <Button variant="ghost" className="hidden sm:flex text-gray-700 hover:text-emerald-600">
              <Search className="h-5 w-5" />
            </Button>

            <Button
              variant="ghost"
              className="md:hidden text-gray-700 hover:text-emerald-600"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-4 space-y-4">
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-gray-700 font-medium">Language</span>
                <LanguageSwitcher />
              </div>

              <Link
                href={`${LINK_BASE}`}
                className="block text-gray-700 hover:text-emerald-600 transition-colors font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.nav.home}
              </Link>

              <Link
                href={`${LINK_BASE}/weight-loss-supplements`}
                className="block text-gray-700 hover:text-emerald-600 font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.categories.weightLoss}
              </Link>

              <Link
                href={`${LINK_BASE}/dental-health-supplements`}
                className="block text-gray-700 hover:text-emerald-600 font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.nav.dentalHealth}
              </Link>

              <Link
                href={`${LINK_BASE}/dietary-supplements`}
                className="block text-gray-700 hover:text-emerald-600 font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.nav.dietary}
              </Link>

              <Link
                href={`${LINK_BASE}/blog`}
                className="block text-gray-700 hover:text-emerald-600 font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.nav.blog}
              </Link>

              <Link
                href={`${LINK_BASE}/about`}
                className="block text-gray-700 hover:text-emerald-600 font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.nav.about}
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
export { Header }
