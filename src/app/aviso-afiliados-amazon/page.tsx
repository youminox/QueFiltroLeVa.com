import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon — ${SITE_DOMAIN}`,
  description:
    "Declaración oficial de transparencia y participación en el Programa de Afiliados de Amazon España (charlielingan-21) y Amazon USA/Latam (charlielingan-20).",
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2.25rem] bg-[#9ad7e0] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black tracking-tight text-[#0d2b36] sm:text-4xl">
            Aviso de Afiliados de Amazon
          </h1>
          <p className="mt-2 text-sm text-[#143744]">
            Transparencia comercial conforme al Acuerdo Operativo de Amazon Associates y normativas de divulgación publicitaria.
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#cbe3e8] bg-white p-7 sm:p-9 space-y-4 text-[15px] leading-relaxed text-[#203d47]">
          <p>
            <strong>En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.</strong>
          </p>
          <p>
            Este sitio web, propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold underline text-[#0d2b36]">
              {LEGAL_OWNER.name}
            </Link>{" "}
            (domiciliado en {LEGAL_OWNER.address}, contacto:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline font-bold text-[#0e7c95]">
              {LEGAL_OWNER.email}
            </a>
            ), participa en el Programa de Afiliados de Amazon EU (Amazon.es, identificador <code>charlielingan-21</code>) y en el Programa de Afiliados de Amazon Services LLC (Amazon.com para Estados Unidos y Latinoamérica, identificador <code>charlielingan-20</code>).
          </p>
          <p>
            Cuando haces clic en un botón o enlace verificado hacia Amazon desde nuestras comparativas o desde el Buscador de Compatibilidad y realizas una compra elegible, Amazon puede asignar una comisión al propietario del sitio. <strong>Esto nunca incrementa el precio final que pagas</strong> ni modifica las condiciones de envío, garantía o devolución ofrecidas por Amazon.
          </p>
          <p>
            Todos los enlaces comerciales salientes hacia Amazon incorporan los atributos técnicos <code>rel=&quot;nofollow sponsored&quot;</code> siguiendo estrictamente las directrices oficiales de Google Search. Los precios, disponibilidad y características técnicas de los productos pueden variar en Amazon en cualquier momento; verifica siempre la ficha oficial antes de confirmar tu pedido.
          </p>
        </div>
      </div>
    </section>
  );
}
