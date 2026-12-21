// home
import { CategoriesSection } from "@/components/home/CategoriesSection"
import { HomeHeroCarousel } from "@/components/home/homecarouse"
import { ReviewsSection } from "@/components/home/ReviewsSection"
import { TrustSection } from "@/components/home/TrustSection"
import { getTranslation } from "@/lib/i18n"
import { ProductknowMoreSection } from "@/components/productKnowMore"
import { JsonLd } from "@/components/JsonLd"
import { itemListSchema } from "@/lib/structured-data"
import { PRODUCT_CATALOG, getProductInternalUrl } from "@/lib/products-catalog"

export default async function HomePage({ params }: { params: Promise<{ locale: string; country: string }> }) {
  const { locale, country } = await params
  const translations = getTranslation(locale as "en" | "es")
  
  const isSpanish = locale === "es"
  
 const combinedKnowMoreData = isSpanish ? {
    title: "SuppleLogic: Decisiones de Salud Basadas en la Lógica, no en el Marketing",
    summary: "SuppleLogic es una plataforma dedicada a reseñas de suplementos honestas e impulsadas por la investigación. Te ayudamos a filtrar la exageración publicitaria analizando ingredientes, beneficios y experiencias reales para que tomes decisiones de compra más inteligentes y seguras.",
    knowMore: "Saber Más",
    knowLess: "Mostrar Menos",
    sections: [
      {
        "type": "text",
        "heading": "Nuestra Misión: Tu Salud es lo Primero",
        "content": "Nuestra misión en SuppleLogic es simple: proporcionar reseñas de suplementos honestas, lógicas y fáciles de entender. Creemos que los suplementos deben apoyar tu salud, no confundirte ni engañarte. Nos enfocamos en la transparencia y la educación para empoderar tus decisiones de bienestar.",
      },
      {
        "type": "list",
        "heading": "Cómo Evaluamos Cada Suplemento",
        "content": "Cada producto en SuppleLogic pasa por un proceso de evaluación estructurado para garantizar la máxima calidad:",
        "items": [
          "Calidad de Ingredientes – ¿Son efectivos y seguros?",
          "Evidencia Científica – ¿Existe investigación real detrás de las afirmaciones?",
          "Beneficios vs. Promesas – ¿Coinciden los resultados con el marketing?",
          "Efectos Secundarios y Seguridad – ¿Quién debería evitar el producto?",
          "Relación Calidad-Precio – ¿Está justificado el precio?"
        ]
      },
      {
        "type": "stat",
        "heading": "¿Por qué confiar en SuppleLogic?",
        "stats": [
          { "value": "100%", "label": "Análisis Independiente" },
          { "value": "Ciencia", "label": "Enfoque basado en investigación" },
          { "value": "Real", "label": "Experiencias de usuarios verificadas" }
        ]
      },
      {
        "type": "table",
        "heading": "SuppleLogic vs. Reseñas Típicas",
        "table": {
          "headers": ["Característica", "SuppleLogic", "Otros Sitios"],
          "rows": [
            ["Análisis de Ingredientes", "Profundo y Basado en Ciencia", "Superficial"],
            ["Transparencia de Afiliados", "Clara y Honesta", "A menudo oculta"],
            ["Promesas de 'Milagro'", "Nunca (Solo hechos)", "Comunes"],
            ["Enfoque en Seguridad", "Prioridad Alta", "Ignorado a menudo"]
          ]
        }
      },
      {
        "type": "faq",
        "heading": "Preguntas Frecuentes",
        "faqs": [
          {
            "q": "¿Son imparciales las reseñas de SuppleLogic?",
            "a": "Sí. Todas las reseñas se escriben de forma independiente. Las comisiones de afiliados nunca influyen en nuestras evaluaciones."
          },
          {
            "q": "¿SuppleLogic es un sitio médico?",
            "a": "No. Proporcionamos contenido informativo únicamente. Siempre consulte a un profesional de la salud antes de comenzar cualquier suplemento."
          },
          {
            "q": "¿Qué es SuppleLogic y cómo ayuda a los usuarios?",
            "a": "SuppleLogic es un sitio web de reseñas e información sobre suplementos que ayuda a los usuarios a descubrir, comparar y entender diferentes suplementos de salud basados en sus necesidades. Proporciona insights sobre productos, beneficios y contenido educativo para que las personas tomen decisiones informadas sobre suplementos."
          },
          {
            "q": "¿SuppleLogic vende suplementos directamente?",
            "a": "No, SuppleLogic no fabrica ni vende suplementos directamente. En cambio, reseña y recomienda suplementos y puede proporcionar enlaces a sitios web oficiales o vendedores confiables donde los usuarios pueden comprar productos de manera segura."
          },
          {
            "q": "¿Cómo elige SuppleLogic qué suplementos destacar?",
            "a": "SuppleLogic selecciona suplementos basados en popularidad, interés de los usuarios, tendencias de salud y relevancia del producto en categorías como pérdida de peso, salud dental y bienestar general."
          },
          {
            "q": "¿Las reseñas de suplementos en SuppleLogic son imparciales?",
            "a": "Las reseñas buscan ser informativas y basadas en investigación, destacando ingredientes, beneficios y posibles limitaciones. Sin embargo, los usuarios siempre deben hacer su propia investigación y consultar a un profesional de la salud antes de usar cualquier suplemento."
          },
          {
            "q": "¿Puedo confiar en la información proporcionada en SuppleLogic?",
            "a": "El sitio web proporciona contenido educativo sobre suplementos, ingredientes y beneficios, pero no es una autoridad médica. La información debe usarse con fines de aprendizaje y no como sustituto de consejo médico profesional."
          },
          {
            "q": "¿Quién debería usar SuppleLogic?",
            "a": "SuppleLogic es ideal para personas que buscan aprender sobre suplementos para pérdida de peso, salud dental, bienestar o mejora general de la salud antes de tomar una decisión de compra."
          },
          {
            "q": "¿SuppleLogic proporciona consejos de salud o médicos?",
            "a": "No, SuppleLogic proporciona contenido educativo y basado en reseñas solamente. No ofrece diagnósticos médicos, planes de tratamiento ni consejos de atención médica profesional."
          },
          {
            "q": "¿Con qué frecuencia se actualiza el contenido en SuppleLogic?",
            "a": "El contenido se actualiza típicamente cuando nuevos suplementos, tendencias o investigaciones se vuelven relevantes, asegurando que los usuarios obtengan insights actualizados sobre productos de salud populares y temas de bienestar."
          },
          {
            "q": "¿Por qué SuppleLogic recomienda marcas específicas de suplementos?",
            "a": "Marcas específicas pueden recomendarse basadas en la calidad de los ingredientes, retroalimentación de clientes, demanda del mercado y posicionamiento general del producto dentro de la industria de suplementos de salud."
          },
          {
            "q": "¿SuppleLogic gana dinero de enlaces de afiliados?",
            "a": "Sí, SuppleLogic puede ganar una pequeña comisión de afiliados cuando los usuarios compran suplementos a través de enlaces recomendados, pero esto no aumenta el precio pagado por el cliente."
          }
        ]
      },
      {
        "type": "cta",
        "heading": "¿Listo para encontrar el suplemento ideal?",
        "content": "Explore nuestras categorías de pérdida de peso, salud digestiva, cuidado oral y más para encontrar soluciones que realmente tengan sentido para su salud.",
        "button": { "text": "Ver Todas las Reseñas", "href": "/reviews" }
      }
    ]
  } : {
    title: "SuppleLogic: Health Decisions Based on Logic, Not Hype",
    summary: "SuppleLogic is a trusted platform dedicated to honest, research-driven supplement reviews. We help you cut through marketing hype by analyzing ingredients, claimed benefits, and real user experiences so you can make smarter, safer buying decisions.",
    knowMore: "Know More",
    knowLess: "Show Less",
    sections: [
      {
        "type": "text",
        "heading": "Our Mission: Your Health First",
        "content": "Our mission at SuppleLogic is simple: to provide honest, logical, and easy-to-understand supplement reviews. We believe supplements should support your health—not confuse or mislead you. We prioritize transparency and education to empower your wellness decisions.",
      },
      {
        "type": "list",
        "heading": "How We Review Every Supplement",
        "content": "Every product featured on SuppleLogic goes through a structured evaluation process to ensure maximum quality:",
        "items": [
          "Ingredient Quality – Are the ingredients effective and safe?",
          "Scientific Evidence – Is there real research behind the claims?",
          "Benefits vs Claims – Do results match marketing promises?",
          "Side Effects & Safety – Who should avoid it?",
          "Value for Money – Is the price justified?"
        ]
      },
      {
        "type": "stat",
        "heading": "Why Trust SuppleLogic?",
        "stats": [
          { "value": "100%", "label": "Independent Analysis" },
          { "value": "Science", "label": "Based research approach" },
          { "value": "Real", "label": "User feedback considered" }
        ]
      },
      {
        "type": "table",
        "heading": "SuppleLogic vs. Typical Review Sites",
        "table": {
          "headers": ["Feature", "SuppleLogic", "Other Sites"],
          "rows": [
            ["Ingredient Analysis", "Deep & Science-Based", "Surface-level"],
            ["Affiliate Transparency", "Clear & Honest", "Often Hidden"],
            ["'Miracle' Claims", "Never (Facts only)", "Common"],
            ["Safety Focus", "High Priority", "Often Ignored"]
          ]
        }
      },
      {
        "type": "faq",
        "heading": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Are SuppleLogic reviews unbiased?",
            "a": "Yes. All reviews are written independently using ingredient analysis and research data. Affiliate commissions do not affect our evaluations."
          },
          {
            "q": "Is SuppleLogic a medical website?",
            "a": "No. We provide informational content only. Always consult a healthcare professional before starting any supplement."
          },
          {
            "q": "What is SuppleLogic and how does it help users?",
            "a": "SuppleLogic is a supplement review and information website that helps users discover, compare, and understand different health supplements based on their needs. It provides product insights, benefits, and educational content so people can make informed supplement decisions."
          },
          {
            "q": "Does SuppleLogic sell supplements directly?",
            "a": "No, SuppleLogic does not directly manufacture or sell supplements. Instead, it reviews and recommends supplements and may provide links to official websites or trusted sellers where users can purchase products safely."
          },
          {
            "q": "How does SuppleLogic choose which supplements to feature?",
            "a": "SuppleLogic selects supplements based on popularity, user interest, health trends, and product relevance in categories like weight loss, dental health, and overall wellness."
          },
          {
            "q": "Are the supplement reviews on SuppleLogic unbiased?",
            "a": "The reviews aim to be informational and research-based, highlighting ingredients, benefits, and potential limitations. However, users should always do their own research and consult a healthcare professional before using any supplement."
          },
          {
            "q": "Can I trust the information provided on SuppleLogic?",
            "a": "The website provides educational content about supplements, ingredients, and benefits, but it is not a medical authority. The information should be used for learning purposes and not as a substitute for professional medical advice."
          },
          {
            "q": "Who should use SuppleLogic?",
            "a": "SuppleLogic is ideal for people looking to learn about supplements for weight loss, dental health, wellness, or general health improvement before making a purchase decision."
          },
          {
            "q": "Does SuppleLogic provide health or medical advice?",
            "a": "No, SuppleLogic provides educational and review-based content only. It does not offer medical diagnoses, treatment plans, or professional healthcare advice."
          },
          {
            "q": "How often is the content on SuppleLogic updated?",
            "a": "Content is typically updated when new supplements, trends, or research become relevant, ensuring users get updated insights about popular health products and wellness topics."
          },
          {
            "q": "Why does SuppleLogic recommend specific supplement brands?",
            "a": "Specific brands may be recommended based on ingredient quality, customer feedback, market demand, and overall product positioning within the health supplement industry."
          },
          {
            "q": "Does SuppleLogic earn money from affiliate links?",
            "a": "Yes, SuppleLogic may earn a small affiliate commission when users purchase supplements through recommended links, but this does not increase the price paid by the customer."
          }
        ]
      },
      {
        "type": "cta",
        "heading": "Ready to find the right supplement?",
        "content": "Explore our latest reviews across weight loss, gut health, oral care, and more to find supplements that actually make sense for your goals.",
        "button": { "text": "Explore All Reviews", "href": "/reviews" }
      }
    ]
  };

  return (
    <div>
      <JsonLd
        data={itemListSchema(
          "Supplement reviews",
          PRODUCT_CATALOG.map((p) => ({
            name: `${p.displayName} Review`,
            path: getProductInternalUrl(p),
          }))
        )}
      />
      {/* These sections are client components: pass each one only the
          translation keys it reads, so the page doesn't serialize the whole
          translation bundle into its HTML. */}
      <HomeHeroCarousel translations={{ hero: translations.hero, common: translations.common }} locale={locale} country={country} />
      <CategoriesSection translations={{ categories: translations.categories, common: translations.common }} locale={locale} country={country} />
      <TrustSection translations={{ trust: translations.trust }} />
      <ReviewsSection translations={{ reviews: translations.reviews }} />
      <ProductknowMoreSection translations={{ productKnowMore: combinedKnowMoreData }} />
    </div>
  )
}