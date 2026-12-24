import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Number(page);
  return {
    title: `Guías y Comparativas de Filtros de Agua — Página ${pageNum}`,
    description: `Página ${pageNum} del archivo de guías técnicas y análisis de filtros de agua en QueFiltroLeVa.com.`,
    alternates: {
      canonical: pageNum <= 1 ? `${SITE_URL}/guias/` : `${SITE_URL}/guias/pagina/${pageNum}/`,
    },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });
  const totalPages = Math.max(1, Math.ceil(published.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isInteger(pageNum) || pageNum < 1 || pageNum > totalPages) notFound();

  return (
    <ClusterHubView
      title="Guías y Comparativas de Filtración de Agua"
      subtitle="Índice completo de análisis técnicos, comparativas verificadas y guías de mantenimiento activas."
      badge={`Archivo Editorial · Página ${pageNum}`}
      articles={published}
      currentPage={pageNum}
      basePath="/guias"
    />
  );
}
