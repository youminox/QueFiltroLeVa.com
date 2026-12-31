"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonTimestamp,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface ShowcaseProduct {
  id: string;
  badge: string;
  category: string;
  name: string;
  subtitle: string;
  specs: string;
  guideHref: string;
  queryES: string;
  queryUS: string;
}

const SHOWCASE_PRODUCTS: ShowcaseProduct[] = [
  {
    id: "brita-maxtra-pro",
    badge: "Top Jarras",
    category: "Jarras Filtrantes",
    name: "Brita Maxtra Pro All-in-1 (Pack Recambios)",
    subtitle: "Malla fina 4× superior contra cloro, cal, PFAS y microplásticos",
    specs: "150 L / cartucho · Compatible Marella, Style, Aluna y Flow",
    guideHref: "/brita-maxtra-pro-all-in-1-limescale-expert-analisis/",
    queryES: "Brita Maxtra Pro All-in-1 pack filtros agua",
    queryUS: "Brita Maxtra Pro water filter replacement pack",
  },
  {
    id: "waterdrop-g3p600",
    badge: "Top Ósmosis",
    category: "Ósmosis Sin Tanque",
    name: "Waterdrop G3P600 Flujo Directo 600 GPD",
    subtitle: "Certificación NSF 58/42/372 con ratio 2:1 y grifo inteligente TDS",
    specs: "0.0001 µm · Sin depósito · 8 etapas de filtración",
    guideHref: "/waterdrop-g3p600-osmosis-inversa-analisis/",
    queryES: "Waterdrop G3P600 osmosis inversa sin tanque",
    queryUS: "Waterdrop G3P600 tankless reverse osmosis system",
  },
  {
    id: "samsung-haf-cin",
    badge: "Top Frigorífico",
    category: "Frigoríficos OEM",
    name: "Filtro Samsung HAF-CIN DA29-00020B (OEM / NSF)",
    subtitle: "Cartucho interno de carbón activado para neveras French Door y Side-by-Side",
    specs: "NSF/ANSI 42 y 53 · 1.135 L / 6 meses · Giro 90°",
    guideHref: "/samsung-da29-00020b-haf-cin-analisis-compatibles/",
    queryES: "filtro agua frigorifico Samsung DA29-00020B HAF-CIN",
    queryUS: "Samsung DA29-00020B HAF-CIN refrigerator water filter",
  },
  {
    id: "philips-aquaclean",
    badge: "Top Cafeteras",
    category: "Cafeteras Espresso",
    name: "Philips Saeco AquaClean CA6903/10 Antical",
    subtitle: "Intercambio iónico para hasta 5.000 tazas sin descalcificar",
    specs: "Compatible Philips Series 1200–5400, LatteGo y Saeco",
    guideHref: "/mejores-filtros-agua-cafeteras-superautomaticas-espresso/",
    queryES: "Philips AquaClean CA6903 filtro agua cafetera",
    queryUS: "Philips AquaClean CA6903 coffee machine water filter",
  },
];

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [isLive, setIsLive] = useState(false);
  const [itemsByQuery, setItemsByQuery] = useState<Record<string, AmazonLiveItem[]>>({});
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qflv-region-change", onChange);
    return () => window.removeEventListener("qflv-region-change", onChange);
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (region !== "ES") {
      setIsLive(false);
      setItemsByQuery({});
      return;
    }

    fetchAmazonBundle({
      searchQueries: SHOWCASE_PRODUCTS.map((p) => p.queryES),
      country: "ES",
    }).then((bundle) => {
      if (cancelled) return;
      if (!bundle.live) {
        setIsLive(false);
        setItemsByQuery({});
        return;
      }
      setIsLive(true);
      setItemsByQuery(bundle.searches);
    });

    return () => {
      cancelled = true;
    };
  }, [region]);

  const fetchedLabel = useMemo(() => {
    if (region !== "ES" || !isLive) return "";
    const allDates = Object.values(itemsByQuery)
      .flat()
      .filter((i) => i.price_display && i.fetched_at)
      .map((i) => i.fetched_at)
      .sort();
    return allDates.length > 0 ? formatAmazonTimestamp(allDates[allDates.length - 1]) : "";
  }, [region, isLive, itemsByQuery]);

  return (
    <section
      id="vitrina-amazon"
      className="scroll-mt-20 border-t border-[#cbe3e8] bg-[#e5f3f6]/65 py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="font-script-note text-2xl font-bold text-[#0e7c95]">
              {region === "ES" && isLive
                ? "precios y disponibilidad en directo · Amazon España"
                : "recambios y purificadores estrella"}
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#0d2b36] sm:text-5xl">
              Filtros Más Buscados en Amazon
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#2c4e5a]">
              Selección verificada de cartuchos para jarras, ósmosis inversa sin tanque, frigoríficos americanos y cafeteras superautomáticas con enlace directo a tu tienda regional.
            </p>
          </div>
          <Link
            href="/buscador/"
            className="inline-flex items-center gap-2 rounded-full border border-[#0d2b36]/20 bg-white px-5 py-2.5 text-xs font-extrabold text-[#0d2b36] hover:border-[#0d2b36] self-start"
          >
            Comprobar compatibilidad →
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SHOWCASE_PRODUCTS.map((item) => {
            const hits = region === "ES" && isLive ? itemsByQuery[item.queryES] || [] : [];
            const live = hits[0] || null;
            const altInStock = hits.find(
              (h) => h.asin !== live?.asin && h.in_stock && !h.is_out_of_stock
            );
            const imgUrl =
              region === "ES" && isLive
                ? live?.image_large_url || live?.image_medium_url || null
                : null;
            const showPrice = Boolean(region === "ES" && isLive && live?.price_display);

            return (
              <article
                key={item.id}
                className="qflv-card flex flex-col justify-between rounded-3xl border border-[#cbe3e8] bg-white p-5 shadow-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#0d2b36] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#9ad7e0]">
                      {item.badge}
                    </span>
                    {showPrice && live?.in_stock && !live?.is_out_of_stock && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-900">
                        ✓ En stock
                      </span>
                    )}
                    {region === "ES" && isLive && live?.is_out_of_stock && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900">
                        Sin stock
                      </span>
                    )}
                  </div>

                  {imgUrl && !failedImgs[item.id] && (
                    <a
                      href={live?.detail_page_url || "#"}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="mt-4 flex h-40 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#e1eff2] bg-white p-3"
                    >
                      <img
                        src={imgUrl}
                        alt={live?.title || item.name}
                        loading="lazy"
                        onError={() =>
                          setFailedImgs((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="max-h-full max-w-full object-contain transition-transform duration-200 hover:scale-105"
                      />
                    </a>
                  )}

                  <p className="mt-3 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0e7c95]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-base font-black leading-snug text-[#0d2b36]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#2c4e5a]">
                    {item.subtitle}
                  </p>
                  <p className="mt-2 rounded-xl bg-[#f3f9fa] px-2.5 py-1.5 font-mono text-[10px] font-semibold text-[#2c4e5a]">
                    {item.specs}
                  </p>

                  {showPrice && live && (
                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-xl font-black text-[#0d2b36]">
                        {live.price_display}
                      </span>
                      {live.list_price_display &&
                        live.list_price_display !== live.price_display && (
                          <span className="font-mono text-[11px] text-[#51717d] line-through">
                            {live.list_price_display}
                          </span>
                        )}
                      {typeof live.savings_percentage === "number" &&
                        live.savings_percentage > 0 && (
                          <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                            -{live.savings_percentage}%
                          </span>
                        )}
                    </div>
                  )}

                  {region === "ES" && isLive && live?.is_out_of_stock && altInStock && (
                    <a
                      href={
                        altInStock.detail_page_url ||
                        `https://www.amazon.es/dp/${altInStock.asin}?tag=${altInStock.partner_tag}`
                      }
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="mt-2.5 block rounded-xl border border-amber-200 bg-amber-50 px-2.5 py-2 text-[11px] font-bold text-amber-950 hover:border-amber-400"
                    >
                      Alternativa en stock
                      {altInStock.price_display ? ` (${altInStock.price_display})` : ""} →
                    </a>
                  )}
                </div>

                <div className="mt-4 space-y-2 border-t border-[#e1eff2] pt-3.5">
                  <AmazonButton
                    queryES={item.queryES}
                    queryUS={item.queryUS}
                    asinES={live?.asin}
                    liveUrl={live?.detail_page_url || null}
                    priceDisplay={showPrice ? live?.price_display : null}
                    regionOverride={region}
                    compact
                    className="w-full"
                  />
                  <Link
                    href={item.guideHref}
                    className="block text-center text-[11px] font-extrabold text-[#0e7c95] hover:text-[#0d2b36]"
                  >
                    Leer análisis técnico →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {fetchedLabel && (
          <p className="mt-5 text-center text-[11px] text-[#51717d]">
            Precios y disponibilidad de Amazon España actualizados el {fetchedLabel}. Los precios pueden cambiar en Amazon.
          </p>
        )}
      </div>
    </section>
  );
}
