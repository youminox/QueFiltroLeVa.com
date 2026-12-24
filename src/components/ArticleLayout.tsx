import Link from "next/link";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterById, LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO, type ArticleData } from "@/lib/types";

function slugifyId(text: string, idx: number): string {
  const base = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return base || `seccion-${idx + 1}`;
}

export default function ArticleLayout({
  article,
  related,
  isPublished,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
  isPublished: boolean;
}) {
  const cluster = getClusterById(article.cluster);
  const showImage = Boolean(article.type === "transactional" && article.requiresImage && article.image);

  const tocItems: { id: string; label: string }[] = [];
  if (article.comparisonTable?.rows?.length) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.type === "transactional"
          ? article.transactionalSubtype === "single-product"
            ? "Análisis del modelo y alternativas"
            : "Modelos recomendados en Amazon"
          : "Filtros y repuestos recomendados",
    });
  }
  article.sections.forEach((sec, idx) => {
    tocItems.push({ id: sec.id || slugifyId(sec.heading, idx), label: sec.heading });
  });
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const schemaGraph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        ...(cluster
          ? [
              {
                "@type": "ListItem",
                position: 2,
                name: cluster.shortName,
                item: `${SITE_URL}/categoria/${cluster.id}/`,
              },
              { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
            ]
          : [{ "@type": "ListItem", position: 2, name: article.title, item: canonicalUrl }]),
      ],
    },
    {
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      inLanguage: "es",
      datePublished: article.publishedAt || article.releaseAt,
      dateModified: article.updatedAt || article.releaseAt,
      mainEntityOfPage: canonicalUrl,
      ...(showImage && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
      author: {
        "@type": "Person",
        name: LEGAL_OWNER.name,
        alternateName: "Charlie Lingan",
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  ];

  if (
    article.type === "transactional" &&
    article.products &&
    article.products.length > 1 &&
    (article.transactionalSubtype === "top-ranking" ||
      article.transactionalSubtype === "product-type" ||
      article.transactionalSubtype === "brand" ||
      article.transactionalSubtype === "vs-comparison")
  ) {
    schemaGraph.push({
      "@type": "ItemList",
      name: article.title,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": schemaGraph }),
        }}
      />

      <article className="pb-16">
        {/* Editorial Hero Header — Dual Variant (With Image vs Typographic Without Image) */}
        <header className="border-b border-[#0d2b36]/10 bg-[#9ad7e0]/50 pt-8 pb-10 sm:pt-12 sm:pb-14">
          <div className="wrap">
            {/* Breadcrumbs */}
            <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#2c4e5a]">
              <Link href="/" className="hover:text-[#0d2b36]">
                Inicio
              </Link>
              <span>/</span>
              {cluster && (
                <>
                  <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#0d2b36]">
                    {cluster.shortName}
                  </Link>
                  <span>/</span>
                </>
              )}
              <span className="text-[#0d2b36] line-clamp-1">{article.title}</span>
            </nav>

            <div className={`mt-6 grid gap-8 ${showImage ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"}`}>
              <div className={showImage ? "lg:col-span-7" : ""}>
                <div className="flex flex-wrap items-center gap-2">
                  {cluster && (
                    <Link
                      href={`/categoria/${cluster.id}/`}
                      className="rounded-full bg-[#0d2b36] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#9ad7e0]"
                    >
                      {cluster.icon} {cluster.shortName}
                    </Link>
                  )}
                  {article.type === "transactional" && article.transactionalSubtype ? (
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#0d2b36]">
                      {SUBTYPE_LABELS[article.transactionalSubtype]}
                    </span>
                  ) : (
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#0d2b36]">
                      Guía Técnica
                    </span>
                  )}
                  <span className="font-mono text-[11px] font-bold text-[#2c4e5a]">
                    {article.readTime} · {article.releaseAt}
                  </span>
                  {!isPublished && (
                    <span className="rounded-full bg-amber-900 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-100">
                      Programado ({article.releaseAt})
                    </span>
                  )}
                </div>

                <h1 className="mt-4 font-display text-3xl font-black leading-[1.08] tracking-tight text-[#0d2b36] sm:text-5xl">
                  {article.title}
                </h1>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#1d3e4a]">
                  {article.metaDescription}
                </p>

                {article.filterSpecBadge && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {article.filterSpecBadge.filterCode && (
                      <span className="rounded-full border border-[#0d2b36]/15 bg-white/85 px-3 py-1 font-mono text-[11px] font-bold text-[#0d2b36]">
                        Código: {article.filterSpecBadge.filterCode}
                      </span>
                    )}
                    {article.filterSpecBadge.certifications && (
                      <span className="rounded-full border border-[#0d2b36]/15 bg-white/85 px-3 py-1 font-mono text-[11px] font-bold text-[#0d2b36]">
                        Norma: {article.filterSpecBadge.certifications}
                      </span>
                    )}
                    {article.filterSpecBadge.micronRating && (
                      <span className="rounded-full border border-[#0d2b36]/15 bg-white/85 px-3 py-1 font-mono text-[11px] font-bold text-[#0d2b36]">
                        Filtrado: {article.filterSpecBadge.micronRating}
                      </span>
                    )}
                    {article.filterSpecBadge.serviceLife && (
                      <span className="rounded-full border border-[#0d2b36]/15 bg-white/85 px-3 py-1 font-mono text-[11px] font-bold text-[#0d2b36]">
                        Vida útil: {article.filterSpecBadge.serviceLife}
                      </span>
                    )}
                  </div>
                )}

                <p className="mt-5 rounded-2xl border border-[#0d2b36]/10 bg-white/75 px-4 py-2.5 text-[11px] leading-relaxed text-[#2c4e5a]">
                  <strong>Transparencia editorial:</strong> Como Afiliado de Amazon, QueFiltroLeVa.com puede percibir una comisión por compras cualificadas a través de los enlaces verificados hacia Amazon España y Amazon USA/Latam, sin ningún coste adicional para ti.{" "}
                  <Link href="/aviso-afiliados-amazon/" className="underline font-bold text-[#0d2b36]">
                    Ver aviso
                  </Link>
                  .
                </p>
              </div>

              {showImage && article.image && (
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-xl">
                    <img
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      width={article.imageWidth || 840}
                      height={article.imageHeight || 560}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Body + Sticky Sidebar TOC */}
        <div className="wrap mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {/* Quick Verdict / Featured Snippet Direct Answer */}
            <section className="rounded-[2rem] border-2 border-[#0d2b36] bg-white p-6 sm:p-7 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#9ad7e0] text-sm font-black text-[#0d2b36]">
                  💧
                </span>
                <p className="font-display text-xs font-black uppercase tracking-wider text-[#0d2b36]">
                  {article.type === "transactional" ? "Veredicto Rápido y Puntos Clave" : "Respuesta Directa Verificada"}
                </p>
              </div>
              <p className="mt-3 text-base font-medium leading-relaxed text-[#0d2b36]">
                {article.directAnswer}
              </p>
              {article.filterSpecBadge?.compatibleSystems && (
                <div className="mt-4 rounded-2xl bg-[#f3f9fa] px-4 py-3 text-xs font-semibold text-[#2c4e5a]">
                  <strong className="text-[#0d2b36]">Compatibilidad clave:</strong> {article.filterSpecBadge.compatibleSystems}
                </div>
              )}
            </section>

            {/* Mobile TOC */}
            {tocItems.length > 0 && (
              <details className="rounded-3xl border border-[#cbe3e8] bg-white p-5 lg:hidden">
                <summary className="cursor-pointer font-display text-sm font-black text-[#0d2b36]">
                  Índice de contenidos ({tocItems.length} secciones)
                </summary>
                <ol className="mt-3 space-y-2 text-xs font-semibold text-[#2c4e5a]">
                  {tocItems.map((item, idx) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="hover:text-[#0d2b36] hover:underline">
                        {idx + 1}. {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            {/* Above-the-fold Comparison Table */}
            {article.comparisonTable && article.comparisonTable.rows.length > 0 && (
              <section id="tabla-comparativa" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-black tracking-tight text-[#0d2b36] sm:text-3xl">
                  {article.comparisonTable.caption || "Tabla Comparativa Técnica"}
                </h2>
                <div className="mt-4 qflv-table-wrap">
                  <table className="qflv-table">
                    <thead>
                      <tr>
                        {article.comparisonTable.headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {article.comparisonTable.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className={cIdx === 0 ? "font-bold text-[#0d2b36]" : ""}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Products Analyzed (Amazon Cards) */}
            {article.products && article.products.length > 0 && (
              <section id="modelos-analizados" className="scroll-mt-24 space-y-5">
                <h2 className="font-display text-2xl font-black tracking-tight text-[#0d2b36] sm:text-3xl">
                  {article.type === "transactional"
                    ? article.transactionalSubtype === "single-product"
                      ? "Análisis Detallado del Producto y Alternativas Reales"
                      : "Modelos Analizados y Recomendados en Amazon"
                    : "Filtros y Repuestos Verificados Recomendados"}
                </h2>
                <div className="space-y-5">
                  {article.products.map((prod, idx) => (
                    <AmazonProductCard key={prod.name} product={prod} index={idx} />
                  ))}
                </div>
              </section>
            )}

            {/* Structured Editorial Sections */}
            {article.sections.map((sec, idx) => {
              const secId = sec.id || slugifyId(sec.heading, idx);
              return (
                <section key={secId} id={secId} className="scroll-mt-24 space-y-4">
                  {sec.level === 3 ? (
                    <h3 className="font-display text-xl font-black tracking-tight text-[#0d2b36] sm:text-2xl">
                      {sec.heading}
                    </h3>
                  ) : (
                    <h2 className="font-display text-2xl font-black tracking-tight text-[#0d2b36] sm:text-3xl">
                      {sec.heading}
                    </h2>
                  )}

                  {sec.paragraphs?.map((para, pIdx) => (
                    <p key={pIdx} className="text-[15px] leading-relaxed text-[#203d47]">
                      {para}
                    </p>
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="space-y-2.5 rounded-3xl border border-[#cbe3e8] bg-white p-5 text-sm text-[#203d47]">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#9ad7e0] text-[10px] font-black text-[#0d2b36]">
                            ✓
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <div className="rounded-3xl border-l-4 border-[#0d2b36] bg-[#9ad7e0]/35 p-5">
                      <p className="font-display text-xs font-black uppercase tracking-wider text-[#0d2b36]">
                        {sec.callout.label}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#203d47]">
                        {sec.callout.text}
                      </p>
                    </div>
                  )}

                  {sec.table && sec.table.rows.length > 0 && (
                    <div className="qflv-table-wrap">
                      <table className="qflv-table">
                        <thead>
                          <tr>
                            {sec.table.headers.map((h) => (
                              <th key={h}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className={cIdx === 0 ? "font-bold text-[#0d2b36]" : ""}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              );
            })}

            {/* Buyers Guide */}
            {article.buyersGuide && article.buyersGuide.paragraphs?.length > 0 && (
              <section
                id="guia-de-compra"
                className="scroll-mt-24 rounded-[2rem] border border-[#cbe3e8] bg-white p-6 sm:p-8 space-y-4"
              >
                <span className="font-script-note text-2xl font-bold text-[#0e7c95]">
                  criterios de compra verificados
                </span>
                <h2 className="font-display text-2xl font-black tracking-tight text-[#0d2b36] sm:text-3xl">
                  {article.buyersGuide.heading}
                </h2>
                {article.buyersGuide.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[15px] leading-relaxed text-[#203d47]">
                    {p}
                  </p>
                ))}
              </section>
            )}

            {/* FAQs Accordion */}
            {article.faqs && article.faqs.length > 0 && (
              <section id="preguntas-frecuentes" className="scroll-mt-24 space-y-4">
                <h2 className="font-display text-2xl font-black tracking-tight text-[#0d2b36] sm:text-3xl">
                  Preguntas Frecuentes
                </h2>
                <div className="space-y-3">
                  {article.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="group rounded-3xl border border-[#cbe3e8] bg-white p-5 open:border-[#0d2b36]/40"
                    >
                      <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-base font-extrabold text-[#0d2b36] list-none">
                        <span>{faq.question}</span>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e5f3f6] text-sm font-black transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-[#2c4e5a]">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* E-E-A-T Author & Editorial Methodology Box */}
            <section className="rounded-[2rem] border border-[#cbe3e8] bg-[#e5f3f6] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0e7c95]">
                    Revisión Editorial Independiente · {SITE_NAME}
                  </p>
                  <p className="mt-1 font-display text-lg font-black text-[#0d2b36]">
                    Equipo Técnico dirigido por {LEGAL_OWNER.name}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#2c4e5a]">
                    Contrastamos certificaciones oficiales NSF/ANSI (42, 53, 58, 401 y 177), WQA, fichas OEM de Samsung, LG, Bosch, Brita, Philips y Waterdrop, caudales y costes reales por litro antes de publicar cada análisis.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/sobre-nosotros/"
                    className="rounded-full bg-[#0d2b36] px-4 py-2 text-xs font-extrabold text-[#f3f9fa]"
                  >
                    Metodología Editorial
                  </Link>
                  <Link
                    href="/carlos-eden-lingan-borja/"
                    className="rounded-full border border-[#0d2b36]/20 bg-white px-4 py-2 text-xs font-bold text-[#0d2b36]"
                  >
                    Ver Propietario
                  </Link>
                </div>
              </div>
            </section>
          </div>

          {/* Sticky Sidebar (TOC + Quick Tool CTA + Related Published Guides) */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-22 space-y-6">
              {tocItems.length > 0 && (
                <div className="hidden rounded-3xl border border-[#cbe3e8] bg-white p-5 lg:block">
                  <p className="font-display text-xs font-black uppercase tracking-wider text-[#0d2b36]">
                    En esta guía
                  </p>
                  <ol className="mt-3 space-y-2 text-xs font-semibold text-[#2c4e5a]">
                    {tocItems.map((item, idx) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="block rounded-lg px-2 py-1 hover:bg-[#f3f9fa] hover:text-[#0d2b36] transition-colors"
                        >
                          {idx + 1}. {item.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              <div className="rounded-3xl bg-[#0d2b36] p-6 text-[#f3f9fa]">
                <p className="font-script-note text-2xl font-bold text-[#9ad7e0]">
                  ¿dudas con tu filtro o gasto?
                </p>
                <p className="mt-1 font-display text-lg font-black">
                  Comprueba compatibilidad y coste anual
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#cbe3e8]">
                  Identifica el cartucho OEM y su equivalente NSF para tu nevera, jarra o cafetera, y calcula cuánto ahorras frente al agua embotellada.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    href="/buscador/"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#9ad7e0] px-4 py-2 text-xs font-black text-[#0d2b36] hover:bg-white transition-colors"
                  >
                    <span>Buscador →</span>
                  </Link>
                  <Link
                    href="/calculadora/"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs font-bold text-white hover:bg-white/10 transition-colors"
                  >
                    <span>Calculadora</span>
                  </Link>
                </div>
              </div>

              {related.length > 0 && (
                <div className="rounded-3xl border border-[#cbe3e8] bg-white p-5">
                  <p className="font-display text-xs font-black uppercase tracking-wider text-[#0d2b36]">
                    Guías y Comparativas Relacionadas
                  </p>
                  <ul className="mt-3 space-y-3">
                    {related.map((rel) => (
                      <li key={rel.slug} className="border-b border-[#e1eff2] pb-3 last:border-none last:pb-0">
                        <Link href={`/${rel.slug}/`} className="group block">
                          <span className="font-mono text-[10px] font-bold uppercase text-[#0e7c95]">
                            {rel.type === "transactional" && rel.transactionalSubtype
                              ? SUBTYPE_LABELS[rel.transactionalSubtype]
                              : "Guía Informativa"}
                          </span>
                          <p className="mt-0.5 text-xs font-bold leading-snug text-[#0d2b36] group-hover:text-[#0e7c95] transition-colors">
                            {rel.title}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
