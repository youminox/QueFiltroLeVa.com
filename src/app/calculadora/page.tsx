import type { Metadata } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import FilterToolsSuite from "@/components/FilterToolsSuite";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Calculadora de Costo Mensual y Anual de Filtros de Agua — ${SITE_DOMAIN}`,
  description:
    "Calcula tu gasto mensual, anual y por litro en cartuchos de jarra Brita/Waterdrop, frigorífico, grifo u ósmosis inversa y descubre cuánto ahorras frente al agua embotellada.",
  alternates: { canonical: `${SITE_URL}/calculadora/` },
};

export default function CalculadoraPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);
  return <FilterToolsSuite publishedSlugs={publishedSlugs} defaultTab="calculadora" />;
}
