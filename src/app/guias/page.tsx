import type { Metadata } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Filtros de Agua — ${SITE_DOMAIN}`,
  description:
    "Explora todas las comparativas, análisis de modelos reales en Amazon y guías técnicas sobre filtros de frigorífico, jarras, ósmosis inversa, cafeteras y duchas.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default function GuiasPage() {
  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Guías y Comparativas de Filtración de Agua"
      subtitle="Índice completo de análisis técnicos, comparativas verificadas de Amazon España y USA/Latam, y guías de compatibilidad y mantenimiento publicadas."
      badge="Archivo Editorial Activo"
      articles={published}
      currentPage={1}
      basePath="/guias"
    />
  );
}
