import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Política de Privacidad — ${SITE_DOMAIN}`,
  description:
    "Política de privacidad, uso de cookies, Google AdSense, enlaces de Amazon Afiliados y chat técnico en QueFiltroLeVa.com.",
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaPrivacidadPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2.25rem] bg-[#9ad7e0] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black tracking-tight text-[#0d2b36] sm:text-4xl">
            Política de Privacidad
          </h1>
          <p className="mt-2 text-sm text-[#143744]">
            Titular del tratamiento: {LEGAL_OWNER.name} · {LEGAL_OWNER.address}
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#cbe3e8] bg-white p-7 sm:p-9 space-y-5 text-[15px] leading-relaxed text-[#203d47]">
          <h2 className="font-display text-xl font-black text-[#0d2b36]">1. Responsable del Sitio Web</h2>
          <p>
            El presente sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
              {LEGAL_OWNER.name}
            </Link>
            , domiciliado en {LEGAL_OWNER.address}, con correo electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline text-[#0e7c95]">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>

          <h2 className="font-display text-xl font-black text-[#0d2b36]">2. Datos Recopilados y Finalidad</h2>
          <p>
            Navegar por {SITE_DOMAIN}, usar el Buscador de Compatibilidad y utilizar la Calculadora de Costo Anual no requiere registro ni solicitud de datos personales. Únicamente se almacenan preferencias técnicas locales en el navegador (como la tienda Amazon preferida ES o US/Latam en <code>localStorage</code>). Si utilizas voluntariamente el chat de asistencia técnica, el texto de tu consulta y un identificador anónimo de sesión se procesan para generar la respuesta y mejorar la calidad del soporte; por favor, no introduzcas datos personales sensibles en el chat.
          </p>

          <h2 className="font-display text-xl font-black text-[#0d2b36]">3. Publicidad (Google AdSense) y Enlaces de Afiliados</h2>
          <p>
            {SITE_DOMAIN} puede mostrar anuncios servidos por Google AdSense y enlaces comerciales del Programa de Afiliados de Amazon. Proveedores terceros como Google pueden utilizar cookies para publicar anuncios basados en visitas previas del usuario. Puedes gestionar tus preferencias de personalización publicitaria directamente desde la configuración de anuncios de Google o las opciones de cookies de tu navegador.
          </p>

          <h2 className="font-display text-xl font-black text-[#0d2b36]">4. Derechos del Usuario</h2>
          <p>
            Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, supresión u oposición escribiendo a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline text-[#0e7c95]">
              {LEGAL_OWNER.email}
            </a>{" "}
            indicando el asunto &ldquo;Privacidad {SITE_DOMAIN}&rdquo;.
          </p>
        </div>
      </div>
    </section>
  );
}
