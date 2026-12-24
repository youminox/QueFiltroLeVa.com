import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología de Evaluación — ${SITE_DOMAIN}`,
  description:
    "Conoce cómo investigamos certificaciones NSF/ANSI, códigos OEM de refrigeradores, jarras, cafeteras y sistemas de ósmosis inversa en QueFiltroLeVa.com.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-8">
        <div className="rounded-[2.25rem] bg-[#9ad7e0] p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-[#0d2b36] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#9ad7e0]">
            E-E-A-T · Metodología Independiente
          </span>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-[#0d2b36] sm:text-5xl">
            Sobre {SITE_NAME} y Cómo Evaluamos Cada Filtro
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#143744]">
            <strong>{SITE_DOMAIN}</strong> es una guía editorial independiente en español propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            ({LEGAL_OWNER.address}), dedicada a identificar compatibilidades exactas de cartuchos de agua y analizar con rigor técnico purificadores disponibles en Amazon España y USA/Latinoamérica.
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#cbe3e8] bg-white p-7 sm:p-9 space-y-5 text-[15px] leading-relaxed text-[#203d47]">
          <h2 className="font-display text-2xl font-black text-[#0d2b36]">
            Cómo Investigamos y Evaluamos los Productos
          </h2>
          <p>
            El sector de la filtración de agua está lleno de afirmaciones imprecisas y repuestos compatibles sin respaldo de laboratorio. Para que cada análisis de <strong>{SITE_DOMAIN}</strong> sea útil y verificable, aplicamos cinco criterios técnicos obligatorios:
          </p>
          <ul className="space-y-3 rounded-3xl bg-[#f3f9fa] p-5 text-sm">
            <li><strong>1. Verificación de certificaciones reales (NSF/ANSI y WQA):</strong> Distinguimos entre filtros oficialmente certificados bajo normas NSF/ANSI 42 (cloro/sabor), 53 (plomo, quistes, PFAS), 58 (ósmosis inversa / TDS), 401 (contaminantes emergentes) y 177 (ducha) frente a productos únicamente &ldquo;probados según estándares&rdquo;.</li>
            <li><strong>2. Comprobación de encastre y compatibilidad OEM:</strong> Contrastamos manuales oficiales de Samsung, LG, Bosch, Siemens, Whirlpool, GE, Frigidaire, Brita, Philips, Waterdrop, De&apos;Longhi y Jura para evitar errores de bayoneta, rosca M22/M24 o chips RFID.</li>
            <li><strong>3. Coste real anual y por litro filtrado:</strong> Calculamos no solo el precio del aparato inicial, sino el desembolso anual en recambios según litros filtrados y límite higiénico de meses.</li>
            <li><strong>4. Honestidad en limitaciones y rechazo de agua:</strong> Indicamos claramente cuándo un filtro conserva minerales (y no baja el TDS), cuánto agua rechaza una ósmosis y cuándo conviene remineralizar.</li>
            <li><strong>5. Independencia editorial:</strong> Las recomendaciones no están patrocinadas por marcas. La web se financia mediante enlaces de afiliado de Amazon y publicidad programática transparente.</li>
          </ul>
          <p className="text-sm text-[#51717d]">
            ¿Sugerencias o consultas técnicas? Escríbenos a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#0e7c95] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
