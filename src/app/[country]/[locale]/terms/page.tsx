// app/terms/page.tsx
import type { Metadata } from 'next';
import Terms from '@/components/terms';
import { SITE_ORIGIN, primaryHreflang, robotsFor } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; locale: string }>;
}): Promise<Metadata> {
  const { country, locale } = await params;
  return {
    title: 'Terms of Service | SuppleLogic',
    description: 'The terms and conditions for using the SuppleLogic website.',
    metadataBase: new URL(SITE_ORIGIN),
    alternates: {
      // Self-canonical — see privacy/page.tsx for why this is explicit.
      canonical: `/${country}/${locale}/terms`,
      languages: primaryHreflang((cty, lang) => `/${cty}/${lang}/terms`),
    },
    robots: robotsFor(country),
  };
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Terms />
    </div>
  );
}