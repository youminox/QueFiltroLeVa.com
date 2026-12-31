"use client";

import { useEffect, useMemo, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonVariations,
  formatAmazonTimestamp,
  type AmazonLiveItem,
  type AmazonVariation,
} from "@/lib/amazon-creators-client";
import AmazonProductCard from "@/components/AmazonProductCard";
import AmazonButton from "@/components/AmazonButton";

interface ResolvedProductEntry {
  liveItem: AmazonLiveItem | null;
  alternatives: AmazonLiveItem[];
  variations: AmazonVariation[];
  variationDimensions: string[];
}

export default function AmazonLiveComparisonBlock({
  products,
}: {
  products: ArticleProduct[];
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [isLive, setIsLive] = useState(false);
  const [resolvedMap, setResolvedMap] = useState<Record<number, ResolvedProductEntry>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qflv-region-change", onChange);
    return () => window.removeEventListener("qflv-region-change", onChange);
  }, []);

  const productsKey = useMemo(
    () => products.map((p) => `${p.asinES || ""}|${p.queryES}`).join("::"),
    [products]
  );

  useEffect(() => {
    let cancelled = false;

    if (region !== "ES" || products.length === 0) {
      setIsLive(false);
      setResolvedMap({});
      return;
    }

    const asins = products
      .map((p) => p.asinES?.trim().toUpperCase())
      .filter((a): a is string => Boolean(a));
    const searchQueries = products
      .filter((p) => !p.asinES && p.queryES)
      .map((p) => p.queryES.trim());

    fetchAmazonBundle({
      asins,
      searchQueries,
      variationAsin: asins[0],
      country: "ES",
    }).then(async (bundle) => {
      if (cancelled) return;
      if (!bundle.live) {
        setIsLive(false);
        setResolvedMap({});
        return;
      }

      const nextMap: Record<number, ResolvedProductEntry> = {};
      const asinsForVariations: { idx: number; asin: string }[] = [];

      products.forEach((prod, idx) => {
        const directAsin = prod.asinES?.trim().toUpperCase();
        const directItem = directAsin ? bundle.items[directAsin] || null : null;
        const searchHits = prod.queryES ? bundle.searches[prod.queryES.trim()] || [] : [];

        const primary = directItem || searchHits[0] || null;
        const alternatives = searchHits.filter(
          (item) => item.asin !== primary?.asin && item.in_stock && !item.is_out_of_stock
        );

        const hasPreloadedVars =
          directAsin && directAsin === asins[0] && bundle.variations.length > 0;

        nextMap[idx] = {
          liveItem: primary,
          alternatives,
          variations: hasPreloadedVars ? bundle.variations : [],
          variationDimensions: hasPreloadedVars ? bundle.dimensions : [],
        };

        if (primary?.asin && !hasPreloadedVars && asinsForVariations.length < 2) {
          asinsForVariations.push({ idx, asin: primary.asin });
        }
      });

      setIsLive(true);
      setResolvedMap(nextMap);

      // Enrich top resolved items with GetVariations in ES when available
      if (asinsForVariations.length > 0) {
        const varResults = await Promise.all(
          asinsForVariations.map(async ({ idx, asin }) => ({
            idx,
            res: await fetchAmazonVariations(asin, "ES"),
          }))
        );
        if (cancelled) return;
        setResolvedMap((prev) => {
          const updated = { ...prev };
          for (const { idx, res } of varResults) {
            if (updated[idx] && res.variations.length > 1) {
              updated[idx] = {
                ...updated[idx],
                variations: res.variations,
                variationDimensions: res.dimensions,
              };
            }
          }
          return updated;
        });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [region, productsKey, products]);

  const latestFetchedAt = useMemo(() => {
    if (region !== "ES" || !isLive) return "";
    const timestamps = Object.values(resolvedMap)
      .filter((e) => e.liveItem?.price_display && e.liveItem?.fetched_at)
      .map((e) => e.liveItem!.fetched_at);
    if (timestamps.length === 0) return "";
    timestamps.sort();
    return formatAmazonTimestamp(timestamps[timestamps.length - 1]);
  }, [region, isLive, resolvedMap]);

  if (!products || products.length === 0) return null;

  return (
    <div className="space-y-5">
      {/* Toolbar: Status + View Mode Toggle (Tarjetas / Tabla Comparativa) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#cbe3e8] bg-[#f3f9fa] px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-bold text-[#2c4e5a]">
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              region === "ES" && isLive ? "bg-emerald-500" : "bg-[#0e7c95]"
            }`}
          />
          <span>
            {region === "ES" && isLive
              ? "Precios y stock en directo · Amazon España"
              : region === "ES"
                ? "Enlaces verificados · Amazon España"
                : "Enlaces verificados · Amazon USA / Latam"}
          </span>
        </div>

        {products.length > 1 && (
          <div
            className="inline-flex rounded-full border border-[#cbe3e8] bg-white p-0.5 text-[11px] font-extrabold"
            role="tablist"
            aria-label="Modo de visualización de productos"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "cards"}
              onClick={() => setViewMode("cards")}
              className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                viewMode === "cards"
                  ? "bg-[#0d2b36] text-[#f3f9fa]"
                  : "text-[#2c4e5a] hover:text-[#0d2b36]"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "table"}
              onClick={() => setViewMode("table")}
              className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                viewMode === "table"
                  ? "bg-[#0d2b36] text-[#f3f9fa]"
                  : "text-[#2c4e5a] hover:text-[#0d2b36]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>
        )}
      </div>

      {viewMode === "cards" || products.length === 1 ? (
        <div className="space-y-5">
          {products.map((prod, idx) => {
            const entry = resolvedMap[idx];
            return (
              <AmazonProductCard
                key={prod.name}
                product={prod}
                index={idx}
                region={region}
                liveItem={entry?.liveItem || null}
                alternatives={entry?.alternatives || []}
                variations={entry?.variations || []}
                variationDimensions={entry?.variationDimensions || []}
                isLive={isLive}
              />
            );
          })}
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-[#cbe3e8] bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#cbe3e8] bg-[#e5f3f6] font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#0d2b36]">
                  <th className="px-4 py-3.5">Producto</th>
                  <th className="px-4 py-3.5">Ideal para</th>
                  <th className="px-4 py-3.5">Tecnología / Norma</th>
                  <th className="px-4 py-3.5">
                    {region === "ES" && isLive ? "Precio Amazon.es" : "Disponibilidad"}
                  </th>
                  <th className="px-4 py-3.5 text-right">Oferta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e1eff2]">
                {products.map((prod, idx) => {
                  const entry = resolvedMap[idx];
                  const live = region === "ES" && isLive ? entry?.liveItem || null : null;
                  const img = live?.image_medium_url || live?.image_large_url || null;
                  const showPrice = Boolean(live && live.price_display);

                  return (
                    <tr key={prod.name} className="hover:bg-[#f3f9fa]/70 transition-colors">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          {img && (
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#cbe3e8] bg-white p-1">
                              <img
                                src={img}
                                alt={prod.name}
                                loading="lazy"
                                className="max-h-full max-w-full object-contain"
                              />
                            </div>
                          )}
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono text-[10px] font-black text-[#0e7c95]">
                                #{idx + 1}
                              </span>
                              {prod.badge && (
                                <span className="rounded-full bg-[#9ad7e0]/50 px-2 py-0.5 text-[10px] font-extrabold text-[#0d2b36]">
                                  {prod.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 font-display text-sm font-black text-[#0d2b36]">
                              {prod.name}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-[#203d47]">{prod.bestFor}</td>
                      <td className="px-4 py-3.5 text-[#2c4e5a]">
                        <div>{prod.technology || prod.capacityOrLife || "—"}</div>
                        {prod.certifications && (
                          <div className="mt-0.5 font-mono text-[10px] font-bold text-[#0e7c95]">
                            {prod.certifications}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        {showPrice && live ? (
                          <div>
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-display text-base font-black text-[#0d2b36]">
                                {live.price_display}
                              </span>
                              {live.list_price_display &&
                                live.list_price_display !== live.price_display && (
                                  <span className="font-mono text-[10px] text-[#51717d] line-through">
                                    {live.list_price_display}
                                  </span>
                                )}
                            </div>
                            <div className="mt-1 flex flex-wrap items-center gap-1">
                              {typeof live.savings_percentage === "number" &&
                                live.savings_percentage > 0 && (
                                  <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                                    -{live.savings_percentage}%
                                  </span>
                                )}
                              {live.is_out_of_stock ? (
                                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900">
                                  Sin stock
                                </span>
                              ) : live.in_stock ? (
                                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-900">
                                  ✓ En stock
                                </span>
                              ) : null}
                            </div>
                          </div>
                        ) : live?.is_out_of_stock ? (
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900">
                            Temporalmente sin stock
                          </span>
                        ) : (
                          <span className="text-[11px] font-semibold text-[#51717d]">
                            Consultar en Amazon
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <AmazonButton
                          queryES={prod.queryES}
                          queryUS={prod.queryUS}
                          asinES={live?.asin || prod.asinES}
                          asinUS={prod.asinUS}
                          liveUrl={live?.detail_page_url || null}
                          regionOverride={region}
                          label="Ver en Amazon"
                          compact
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {latestFetchedAt && (
            <div className="border-t border-[#e1eff2] bg-[#f3f9fa] px-4 py-2.5 text-[11px] text-[#51717d]">
              Precios y disponibilidad de Amazon España consultados el {latestFetchedAt}. Los precios pueden variar en Amazon.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
