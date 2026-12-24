import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { getClusterById, ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster, page } = await params;
  const meta = getClusterById(cluster);
  if (!meta) return {};
  const pageNum = Number(page);
  return {
    title: `${meta.seoTitle} — Página ${pageNum}`,
    description: meta.seoDescription,
    alternates: {
      canonical:
        pageNum <= 1
          ? `${SITE_URL}/categoria/${meta.id}/`
          : `${SITE_URL}/categoria/${meta.id}/pagina/${pageNum}/`,
    },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster, page } = await params;
  const meta = getClusterById(cluster);
  if (!meta) notFound();

  const pageNum = Number(page);
  const articles = getPublishedArticlesByCluster(meta.id);
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isInteger(pageNum) || pageNum < 1 || pageNum > totalPages) notFound();

  return (
    <ClusterHubView
      title={meta.name}
      subtitle={meta.description}
      badge={`${meta.icon} ${meta.shortName} · Página ${pageNum}`}
      articles={articles}
      currentPage={pageNum}
      basePath={`/categoria/${meta.id}`}
    />
  );
}
