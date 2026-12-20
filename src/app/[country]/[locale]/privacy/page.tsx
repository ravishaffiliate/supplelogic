// app/privacy/page.tsx
import type { Metadata } from 'next';
import Privacy from '@/components/privacy';
import { SITE_ORIGIN, primaryHreflang, robotsFor } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; locale: string }>;
}): Promise<Metadata> {
  const { country, locale } = await params;
  return {
    title: 'Privacy Policy | SuppleLogic',
    description: 'How SuppleLogic collects, uses, and protects your information.',
    metadataBase: new URL(SITE_ORIGIN),
    alternates: {
      // Self-canonical — without this the page inherited the layout's homepage
      // canonical and showed up as "Alternative page with proper canonical tag".
      canonical: `/${country}/${locale}/privacy`,
      languages: primaryHreflang((cty, lang) => `/${cty}/${lang}/privacy`),
    },
    robots: robotsFor(country),
  };
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Privacy />
    </div>
  );
}