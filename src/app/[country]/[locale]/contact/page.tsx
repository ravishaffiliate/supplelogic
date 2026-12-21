// app/[country]/[locale]/contact/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/links";
import { LINK_BASE } from "@/lib/links";
import { SITE_ORIGIN, primaryHreflang, robotsFor } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/structured-data";

const COPY = {
  en: {
    title: "Contact SuppleLogic",
    description:
      "Questions about a supplement review, a correction or a partnership? Email the SuppleLogic team.",
    intro:
      "Have a question about one of our supplement reviews, spotted something that needs correcting, or want to talk about a partnership? Email us and we will get back to you.",
    emailLabel: "Email",
    note: "SuppleLogic publishes reviews only. We do not sell supplements or handle orders: for orders, shipping or refunds, contact the seller you bought from. We cannot give medical advice; please talk to a healthcare professional.",
    back: "Back to home",
    home: "Home",
  },
  es: {
    title: "Contacto con SuppleLogic",
    description:
      "¿Preguntas sobre una reseña, una corrección o una colaboración? Escribe al equipo de SuppleLogic.",
    intro:
      "¿Tienes una pregunta sobre una de nuestras reseñas de suplementos, has visto algo que corregir o quieres hablar de una colaboración? Escríbenos y te responderemos.",
    emailLabel: "Correo electrónico",
    note: "SuppleLogic solo publica reseñas. No vendemos suplementos ni gestionamos pedidos: para pedidos, envíos o reembolsos, contacta con el vendedor. No ofrecemos consejo médico; consulta a un profesional de la salud.",
    back: "Volver al inicio",
    home: "Inicio",
  },
} as const;

function copyFor(locale: string) {
  return locale === "es" ? COPY.es : COPY.en;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; locale: string }>;
}): Promise<Metadata> {
  const { country, locale } = await params;
  const c = copyFor(locale);
  return {
    title: `${c.title} | SuppleLogic`,
    description: c.description,
    metadataBase: new URL(SITE_ORIGIN),
    alternates: {
      canonical: `/${country}/${locale}/contact`,
      languages: primaryHreflang((cty, lang) => `/${cty}/${lang}/contact`),
    },
    robots: robotsFor(country),
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ country: string; locale: string }>;
}) {
  const { country, locale } = await params;
  const c = copyFor(locale);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white px-4 py-16">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: c.home, path: `/${country}/${locale}` },
            { name: c.title, path: `/${country}/${locale}/contact` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: c.title,
            url: `${SITE_ORIGIN}/${country}/${locale}/contact`,
            about: { "@id": `${SITE_ORIGIN}/#organization` },
          },
        ]}
      />
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">{c.title}</h1>
        <p className="mt-4 text-gray-700 leading-relaxed">{c.intro}</p>

        <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
            {c.emailLabel}
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-2 inline-block text-lg font-medium text-gray-900 hover:text-emerald-700"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        <p className="mt-8 text-sm text-gray-600 leading-relaxed">{c.note}</p>

        <Link
          href={LINK_BASE}
          className="mt-10 inline-flex items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          {c.back}
        </Link>
      </div>
    </div>
  );
}
