import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import HeroJunoStage from "@/components/home/HeroJunoStage";
import CurvedMarqueeDivider from "@/components/home/CurvedMarqueeDivider";
import StickyFilterScrollSection from "@/components/home/StickyFilterScrollSection";
import FiltrationLineupShowcase from "@/components/home/FiltrationLineupShowcase";
import AmazonHomeShowcase from "@/components/home/AmazonHomeShowcase";
import FilterToolsSuite from "@/components/FilterToolsSuite";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — ¿Qué Filtro de Agua Le Va? Compatibilidad OEM y Calculadora`,
  description:
    "Descubre qué filtro o cartucho necesita tu frigorífico Samsung, LG, Bosch o Whirlpool, tu jarra Brita/Philips, cafetera o sistema de ósmosis inversa. Buscador interactivo, calculadora anual y comparativas Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Buscador de Filtros de Agua, Costo Anual y Comparativas`,
    description:
      "Guía técnica en español para identificar filtros OEM y compatibles NSF, comparar jarras, filtros de grifo y ósmosis inversa sin tanque.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Puedo usar un filtro compatible certificado NSF en mi frigorífico Samsung, LG o Bosch sin perder calidad?",
    a: "Sí, siempre que el cartucho compatible cuente con certificación real NSF/ANSI 42 y 53 (como Waterdrop, AquaCrest o FilterLogic) y coincida exactamente con el código OEM de tu nevera (por ejemplo DA29-00020B vs DA97-17376B). Además, en modelos con sensor RFID como GE RPWFE o XWFE debes verificar que el compatible integre el chip reconocido por el refrigerador.",
  },
  {
    q: "¿Por qué mi medidor TDS marca casi lo mismo después de filtrar con una jarra Brita o un filtro de grifo?",
    a: "Es completamente normal. El carbón activado y las resinas estándar de las jarras (Brita Maxtra Pro, Philips Micro X-Clean) eliminan cloro, mal sabor, pesticidas, PFAS y parte de la cal, pero conservan los minerales disueltos benignos (calcio, magnesio, potasio), que son los que mide un medidor TDS. Solo la ósmosis inversa (0.0001 micras) o la desionización de 5 etapas (ZeroWater) reducen el TDS cerca de cero.",
  },
  {
    q: "¿Qué sistema de filtración sale más barato al año: jarra filtrante, filtro de grifo u ósmosis inversa?",
    a: "Para una familia de 3 a 4 personas que consume ~2,500 litros al año, una jarra clásica con cambio mensual puede rondar los 65–95 €/$ al año, mientras que un filtro bajo fregadero sin rechazo (Waterdrop 10UA) o una ósmosis universal de 5 etapas de 10 pulgadas cuesta entre 30 y 50 €/$ al año en recambios, amortizando el equipo en pocos meses frente al agua embotellada.",
  },
  {
    q: "¿Qué filtros eliminan realmente PFAS (químicos eternos) y microplásticos según las normativas de 2026?",
    a: "La ósmosis inversa certificada bajo NSF/ANSI 58 es la tecnología más completa frente a PFAS de cadena corta y larga, nitratos, metales pesados y microplásticos (0.0001 micras). Como alternativa sin instalación ni rechazo de agua, los filtros de bloque de carbón activado avanzado con certificación NSF 53/401 y ultrafiltración de 0.01 a 0.1 micras también retienen microplásticos y gran parte de PFOA/PFOS.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: "Charlie Lingan",
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Hero Juno ("Protein Iced Tea") Adapted to Aqua-Glacier Water Filtration */}
      <HeroJunoStage
        activeCount={published.length}
        imagesCount={featuredWithPhotos.length}
      />

      {/* 2. Curved Arched Deep Ocean Marquee Divider */}
      <CurvedMarqueeDivider />

      {/* 3. Interactive Dual Tool: Compatibility Finder & Annual Maintenance Cost Calculator */}
      <FilterToolsSuite publishedSlugs={publishedSlugs} defaultTab="compatibilidad" />

      {/* 4. Juno Sticky Filter Cartridge + Flowing White Wave + 4 Alternating Tilted Aqua Cards */}
      <StickyFilterScrollSection />

      {/* 5. Juno 3-Format Filtration Showcase Lineup */}
      <FiltrationLineupShowcase />

      {/* 5b. Live Amazon Creators ES Showcase (Strict Hybrid Mode) */}
      <AmazonHomeShowcase />

      {/* 6. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="scroll-mt-20 border-y border-[#cbe3e8] bg-white py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="font-script-note text-2xl font-bold text-[#0e7c95]">
                  selección editorial con análisis real
                </span>
                <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#0d2b36] sm:text-5xl">
                  Rankings y Análisis Destacados en Amazon
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#2c4e5a]">
                  Comparativas técnicas y reseñas a fondo de los purificadores, sistemas de ósmosis inversa, jarras y cartuchos mejor valorados en Amazon España y USA/Latinoamérica.
                </p>
              </div>
              <Link
                href="/guias/"
                className="inline-flex items-center gap-2 rounded-full bg-[#0d2b36] px-5 py-2.5 text-xs font-extrabold text-[#f3f9fa] hover:bg-[#174657] self-start"
              >
                Ver todas las guías →
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  className="qflv-card group flex flex-col overflow-hidden rounded-3xl border border-[#cbe3e8] bg-[#f3f9fa]/60"
                >
                  <div className="relative overflow-hidden bg-[#9ad7e0]/30">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {item.transactionalSubtype && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#0d2b36]/90 px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#9ad7e0]">
                        {SUBTYPE_LABELS[item.transactionalSubtype]}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="font-display text-base font-black leading-snug text-[#0d2b36] group-hover:text-[#0e7c95] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#2c4e5a] line-clamp-2">
                        {item.metaDescription}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#cbe3e8] pt-3 text-[11px] font-bold text-[#0d2b36]">
                      <span>{item.readTime}</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">
                        Ver análisis →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. 8 Thematic Cluster Hubs Bento Grid (<= 2 clicks from Home) */}
      <section id="categorias" className="scroll-mt-20 py-16 sm:py-24">
        <div className="wrap">
          <div className="reveal max-w-2xl">
            <span className="font-script-note text-2xl font-bold text-[#0e7c95]">
              arquitectura por silos técnicos
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#0d2b36] sm:text-5xl">
              Explora las 8 Categorías Especializadas
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.id}/`}
                className="qflv-card group flex flex-col justify-between rounded-3xl border border-[#cbe3e8] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#9ad7e0]/45 text-xl">
                      {c.icon}
                    </span>
                    <span className="rounded-full bg-[#f3f9fa] px-3 py-1 font-mono text-[11px] font-bold text-[#2c4e5a]">
                      {countByCluster.get(c.id) || 0} activas
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-black leading-snug text-[#0d2b36] group-hover:text-[#0e7c95] transition-colors">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#2c4e5a]">
                    {c.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#e1eff2] pt-3 font-mono text-[10px] font-bold text-[#0e7c95]">
                  {c.badge}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Featured Trending Informational Guides */}
      {featuredInfos.length > 0 && (
        <section id="guias" className="scroll-mt-20 border-t border-[#cbe3e8] bg-[#e5f3f6]/70 py-16 sm:py-24">
          <div className="wrap">
            <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="font-script-note text-2xl font-bold text-[#0e7c95]">
                  tendencias de búsqueda en Google
                </span>
                <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#0d2b36] sm:text-5xl">
                  Guías Esenciales: Calidad del Agua, PFAS y Mantenimiento
                </h2>
              </div>
              <Link
                href="/guias/"
                className="rounded-full border border-[#0d2b36]/20 bg-white px-5 py-2.5 text-xs font-extrabold text-[#0d2b36] hover:border-[#0d2b36] self-start"
              >
                Explorar índice completo →
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((info) => (
                <Link
                  key={info.slug}
                  href={`/${info.slug}/`}
                  className="qflv-card group flex flex-col justify-between rounded-3xl border border-[#cbe3e8] bg-white p-5"
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#0e7c95]">
                      <span>GUÍA TÉCNICA</span>
                      <span>{info.readTime}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-base font-black leading-snug text-[#0d2b36] group-hover:text-[#0e7c95] transition-colors">
                      {info.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#2c4e5a] line-clamp-3">
                      {info.metaDescription}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#0d2b36]">
                    Leer guía →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Home FAQs Accordion */}
      <section className="py-16 sm:py-24">
        <div className="wrap max-w-4xl">
          <div className="text-center reveal">
            <span className="font-script-note text-2xl font-bold text-[#0e7c95]">
              dudas frecuentes resueltas
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#0d2b36] sm:text-4xl">
              Preguntas Clave sobre Filtros de Agua
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {HOME_FAQS.map((item) => (
              <details
                key={item.q}
                className="group rounded-3xl border border-[#cbe3e8] bg-white p-5 sm:p-6 open:border-[#0d2b36]/35"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-base font-extrabold text-[#0d2b36] list-none">
                  <span>{item.q}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e5f3f6] text-sm font-black transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#2c4e5a]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
