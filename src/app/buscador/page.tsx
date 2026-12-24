import type { Metadata } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import FilterToolsSuite from "@/components/FilterToolsSuite";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Buscador de Compatibilidad de Filtros de Agua — ${SITE_DOMAIN}`,
  description:
    "Identifica qué filtro original OEM y compatible certificado NSF lleva tu frigorífico Samsung, LG, Bosch, Whirlpool o GE, jarra Brita, Philips, Waterdrop o cafetera.",
  alternates: { canonical: `${SITE_URL}/buscador/` },
};

export default function BuscadorPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);
  return <FilterToolsSuite publishedSlugs={publishedSlugs} defaultTab="compatibilidad" />;
}
