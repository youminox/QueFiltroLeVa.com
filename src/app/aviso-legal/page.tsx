import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto — ${SITE_DOMAIN}`,
  description:
    "Datos legales del propietario de QueFiltroLeVa.com (CARLOS EDEN LINGAN BORJA, Lima, Perú) y canal de contacto directo info@charlielingan.com.",
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2.25rem] bg-[#9ad7e0] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black tracking-tight text-[#0d2b36] sm:text-4xl">
            Aviso Legal y Contacto
          </h1>
          <p className="mt-2 text-sm text-[#143744]">
            Información identificativa oficial del titular de {SITE_DOMAIN}.
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#cbe3e8] bg-white p-7 sm:p-9 space-y-5 text-[15px] leading-relaxed text-[#203d47]">
          <ul className="space-y-2 rounded-3xl bg-[#f3f9fa] p-5 text-sm">
            <li><strong>Sitio web:</strong> {SITE_DOMAIN} ({SITE_URL})</li>
            <li><strong>Propietario legal:</strong>{" "}
              <Link href="/carlos-eden-lingan-borja/" className="font-bold underline text-[#0d2b36]">
                {LEGAL_OWNER.name}
              </Link>
            </li>
            <li><strong>Domicilio:</strong> {LEGAL_OWNER.address}</li>
            <li><strong>Correo electrónico de contacto:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline text-[#0e7c95]">
                {LEGAL_OWNER.email}
              </a>
            </li>
          </ul>

          <p>
            Para consultas sobre compatibilidad de filtros, correcciones técnicas, notificaciones legales o asuntos editoriales relacionados con <strong>{SITE_DOMAIN}</strong>, escribe directamente a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline text-[#0e7c95]">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
