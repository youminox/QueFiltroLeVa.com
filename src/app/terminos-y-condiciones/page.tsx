import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Términos y Condiciones — ${SITE_DOMAIN}`,
  description:
    "Condiciones de uso, propiedad intelectual, alcance informativo de las herramientas de compatibilidad y limitación de responsabilidad de QueFiltroLeVa.com.",
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosCondicionesPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2.25rem] bg-[#9ad7e0] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black tracking-tight text-[#0d2b36] sm:text-4xl">
            Términos y Condiciones de Uso
          </h1>
          <p className="mt-2 text-sm text-[#143744]">
            Aplicables a todos los usuarios que acceden y utilizan {SITE_DOMAIN}.
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#cbe3e8] bg-white p-7 sm:p-9 space-y-5 text-[15px] leading-relaxed text-[#203d47]">
          <h2 className="font-display text-xl font-black text-[#0d2b36]">1. Titularidad y Aceptación</h2>
          <p>
            El dominio <strong>{SITE_DOMAIN}</strong> es titularidad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
              {LEGAL_OWNER.name}
            </Link>
            , domiciliado en {LEGAL_OWNER.address} (correo electrónico:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline text-[#0e7c95]">
              {LEGAL_OWNER.email}
            </a>
            ). El acceso y uso del portal implica la aceptación plena de estos términos.
          </p>

          <h2 className="font-display text-xl font-black text-[#0d2b36]">2. Carácter Informativo y Verificación Previa</h2>
          <p>
            Las guías, tablas de equivalencias OEM/NSF, el Buscador de Compatibilidad y la Calculadora de Costo Anual tienen carácter exclusivamente orientativo e informativo. Aunque revisamos con rigor los manuales de fabricantes (Samsung, LG, Bosch, Whirlpool, Brita, Philips, Waterdrop y otros), los fabricantes pueden modificar boquillas, chips RFID o diseños según el lote o país de venta. Verifica siempre la etiqueta física de tu equipo y el cartucho actual antes de comprar o instalar un recambio.
          </p>

          <h2 className="font-display text-xl font-black text-[#0d2b36]">3. Propiedad Intelectual y Marcas de Terceros</h2>
          <p>
            Los textos, diseño visual, código y comparativas originales de {SITE_DOMAIN} pertenecen a {LEGAL_OWNER.name}. Las marcas comerciales mencionadas (Brita, Samsung, LG, Bosch, Philips, Waterdrop, Whirlpool, GE, De&apos;Longhi, Jura, etc.) pertenecen exclusivamente a sus respectivos propietarios y se citan únicamente con fines informativos de identificación y compatibilidad técnica.
          </p>
        </div>
      </div>
    </section>
  );
}
