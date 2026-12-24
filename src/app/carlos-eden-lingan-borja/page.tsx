import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
  description:
    "Conoce a CARLOS EDEN LINGAN BORJA (Charlie Lingan), propietario legal, fundador y responsable editorial de QueFiltroLeVa.com, nuestra misión y contacto directo.",
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
};

export default function CarlosEdenLinganBorjaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    inLanguage: "es",
    mainEntity: {
      "@type": "Person",
      name: LEGAL_OWNER.name,
      alternateName: "Charlie Lingan",
      jobTitle: "Fundador, Propietario Legal y Responsable Editorial",
      email: LEGAL_OWNER.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lima",
        addressCountry: "PE",
      },
      sameAs: ["https://charlielingan.com"],
      worksFor: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="py-12 sm:py-16">
        <div className="wrap max-w-4xl space-y-8">
          <div className="rounded-[2.25rem] bg-[#9ad7e0] p-7 sm:p-11">
            <span className="inline-flex rounded-full bg-[#0d2b36] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#9ad7e0]">
              Transparencia Editorial · Propietario Legal
            </span>
            <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-[#0d2b36] sm:text-5xl">
              {LEGAL_OWNER.name}
            </h1>
            <p className="mt-3 text-base font-medium leading-relaxed text-[#143744]">
              Fundador, propietario legal y responsable editorial de <strong>{SITE_DOMAIN}</strong>, domiciliado en {LEGAL_OWNER.address}. Esta página acredita la titularidad transparente del sitio conforme a los estándares E-E-A-T de Google, Google AdSense y el Acuerdo Operativo de Amazon Afiliados.
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#cbe3e8] bg-white p-7 sm:p-9 space-y-5">
            <h2 className="font-display text-2xl font-black tracking-tight text-[#0d2b36] sm:text-3xl">
              Por qué Charlie Lingan creó {SITE_DOMAIN}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#203d47]">
              Soy <strong>{LEGAL_OWNER.name}</strong> (conocido profesionalmente como <strong>Charlie Lingan</strong>) y fundé <strong>{SITE_DOMAIN}</strong> con una misión clara y cercana: ayudar a familias y oficinas a elegir el filtro de agua correcto sin equivocarse de código ni malgastar dinero en cartuchos incompatibles o promesas de marketing.
            </p>
            <p className="text-[15px] leading-relaxed text-[#203d47]">
              Al buscar un recambio para una refrigeradora Samsung, LG, Bosch o Whirlpool, comparar jarras Brita, Philips o Waterdrop, o evaluar un sistema de ósmosis inversa sin tanque frente a la cal, el cloro y contaminantes emergentes como los PFAS, la información técnica suele estar dispersa y confusa. Por eso reunimos en esta guía un buscador interactivo de compatibilidad, una calculadora transparente del costo mensual y anual de mantenimiento y comparativas honestas de productos reales en Amazon España y Amazon USA/Latinoamérica.
            </p>
            <p className="text-[15px] leading-relaxed text-[#203d47]">
              Puedes conocer más sobre mi trabajo digital, proyectos editoriales y trayectoria profesional en mi sitio web oficial{" "}
              <a
                href="https://charlielingan.com"
                className="font-extrabold text-[#0e7c95] underline decoration-[#0e7c95]/60 underline-offset-4 hover:text-[#0d2b36]"
              >
                charlielingan.com
              </a>
              .
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#cbe3e8] bg-white p-7 sm:p-9 space-y-5">
            <h2 className="font-display text-2xl font-black tracking-tight text-[#0d2b36]">
              Trayectoria y Respaldo Empresarial
            </h2>
            <p className="text-[15px] leading-relaxed text-[#203d47]">
              Además de dirigir medios especializados de utilidad práctica para lectores en español, respaldo mi labor editorial con experiencia directa en emprendimiento, comercio electrónico y gestión empresarial mediante proyectos propios:
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-[#cbe3e8] bg-[#f3f9fa] p-5">
                <p className="font-display text-lg font-black text-[#0d2b36]">You Minox</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#2c4e5a]">
                  Proyecto especializado en comercio electrónico, desarrollo de marca y atención directa al consumidor.
                </p>
              </div>
              <div className="rounded-3xl border border-[#cbe3e8] bg-[#f3f9fa] p-5">
                <p className="font-display text-lg font-black text-[#0d2b36]">Venzzio</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#2c4e5a]">
                  Iniciativa comercial orientada a experiencia de compra digital, selección curada y crecimiento orgánico.
                </p>
              </div>
              <div className="rounded-3xl border border-[#cbe3e8] bg-[#f3f9fa] p-5">
                <p className="font-display text-lg font-black text-[#0d2b36]">Proflimsa</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#2c4e5a]">
                  Respaldo empresarial enfocado en estándares operativos, abastecimiento técnico y calidad de servicio en Perú.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-[#0d2b36] p-7 sm:p-9 text-[#f3f9fa] space-y-4">
            <h2 className="font-display text-2xl font-black text-white">
              Contacto Directo y Responsabilidad Editorial
            </h2>
            <p className="text-sm leading-relaxed text-[#cbe3e8]">
              Si tienes dudas sobre qué cartucho lleva tu refrigerador, jarra, cafetera o sistema de ósmosis, detectas un dato técnico que podamos ampliar o deseas escribirme directamente por cualquier asunto editorial o legal de <strong>{SITE_DOMAIN}</strong>, contáctame en:
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#9ad7e0] px-6 py-3 text-sm font-black text-[#0d2b36] hover:bg-white transition-colors"
              >
                ✉ {LEGAL_OWNER.email}
              </a>
              <Link
                href="/sobre-nosotros/"
                className="rounded-full border border-white/25 px-5 py-3 text-xs font-bold text-white hover:bg-white/10 transition-colors"
              >
                Ver Metodología Editorial
              </Link>
              <Link
                href="/aviso-afiliados-amazon/"
                className="rounded-full border border-white/25 px-5 py-3 text-xs font-bold text-white hover:bg-white/10 transition-colors"
              >
                Aviso de Afiliados Amazon
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
