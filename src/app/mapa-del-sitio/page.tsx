import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio — ${SITE_DOMAIN}`,
  description:
    "Índice HTML completo y actualizado de todas las herramientas, categorías y guías publicadas actualmente en QueFiltroLeVa.com.",
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();

  const byCluster = new Map<string, typeof published>();
  for (const item of published) {
    const arr = byCluster.get(item.cluster) || [];
    arr.push(item);
    byCluster.set(item.cluster, arr);
  }

  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-5xl space-y-10">
        <div className="rounded-[2.25rem] bg-[#9ad7e0] p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-[#0d2b36] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#9ad7e0]">
            Arquitectura HTML Indexable
          </span>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-[#0d2b36] sm:text-5xl">
            Mapa del Sitio de {SITE_DOMAIN}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#1a3c47]">
            Acceso directo a todas las herramientas interactivas, páginas institucionales, las 8 categorías especializadas y los <strong>{published.length} artículos activos</strong> publicados hoy.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#cbe3e8] bg-white p-6">
            <h2 className="font-display text-xl font-black text-[#0d2b36]">
              Páginas Principales y Herramientas
            </h2>
            <ul className="mt-4 space-y-2 text-sm font-semibold text-[#2c4e5a]">
              <li><Link href="/" className="hover:text-[#0e7c95] hover:underline">Inicio — {SITE_DOMAIN}</Link></li>
              <li><Link href="/buscador/" className="hover:text-[#0e7c95] hover:underline">Buscador Interactivo de Compatibilidad OEM/NSF</Link></li>
              <li><Link href="/calculadora/" className="hover:text-[#0e7c95] hover:underline">Calculadora de Costo Mensual y Anual de Filtración</Link></li>
              <li><Link href="/guias/" className="hover:text-[#0e7c95] hover:underline">Índice de Guías y Comparativas</Link></li>
              <li><Link href="/sobre-nosotros/" className="hover:text-[#0e7c95] hover:underline">Sobre Nosotros y Metodología Editorial</Link></li>
              <li><Link href="/carlos-eden-lingan-borja/" className="hover:text-[#0e7c95] hover:underline">Propietario Legal: CARLOS EDEN LINGAN BORJA</Link></li>
              <li><Link href="/aviso-afiliados-amazon/" className="hover:text-[#0e7c95] hover:underline">Aviso de Afiliados de Amazon</Link></li>
              <li><Link href="/politica-de-privacidad/" className="hover:text-[#0e7c95] hover:underline">Política de Privacidad</Link></li>
              <li><Link href="/terminos-y-condiciones/" className="hover:text-[#0e7c95] hover:underline">Términos y Condiciones</Link></li>
              <li><Link href="/aviso-legal/" className="hover:text-[#0e7c95] hover:underline">Aviso Legal y Contacto</Link></li>
            </ul>
          </div>

          <div className="rounded-3xl border border-[#cbe3e8] bg-white p-6">
            <h2 className="font-display text-xl font-black text-[#0d2b36]">
              Las 8 Categorías Especializadas
            </h2>
            <ul className="mt-4 space-y-2 text-sm font-semibold text-[#2c4e5a]">
              {CLUSTERS.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-2">
                  <Link href={`/categoria/${c.id}/`} className="hover:text-[#0e7c95] hover:underline">
                    {c.icon} {c.name}
                  </Link>
                  <span className="font-mono text-xs text-[#51717d]">
                    ({(byCluster.get(c.id) || []).length})
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-8">
          {CLUSTERS.map((c) => {
            const list = byCluster.get(c.id) || [];
            if (list.length === 0) return null;
            return (
              <div key={c.id} className="rounded-3xl border border-[#cbe3e8] bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e1eff2] pb-3">
                  <h2 className="font-display text-xl font-black text-[#0d2b36]">
                    <Link href={`/categoria/${c.id}/`} className="hover:text-[#0e7c95]">
                      {c.icon} {c.name}
                    </Link>
                  </h2>
                  <span className="rounded-full bg-[#e5f3f6] px-3 py-1 font-mono text-xs font-bold text-[#0d2b36]">
                    {list.length} activas
                  </span>
                </div>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {list.map((art) => (
                    <li key={art.slug} className="text-xs leading-snug">
                      <Link
                        href={`/${art.slug}/`}
                        className="font-bold text-[#0d2b36] hover:text-[#0e7c95] hover:underline"
                      >
                        {art.title}
                      </Link>
                      <span className="ml-2 font-mono text-[10px] text-[#51717d]">
                        [{art.type === "transactional" && art.transactionalSubtype ? SUBTYPE_LABELS[art.transactionalSubtype] : "Guía"}]
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
