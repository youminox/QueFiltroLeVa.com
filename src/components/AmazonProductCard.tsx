"use client";

import { useEffect, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  formatAmazonTimestamp,
  type AmazonLiveItem,
  type AmazonVariation,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface AmazonProductCardProps {
  product: ArticleProduct;
  index?: number;
  region?: AmazonStoreRegion;
  liveItem?: AmazonLiveItem | null;
  alternatives?: AmazonLiveItem[];
  variations?: AmazonVariation[];
  variationDimensions?: string[];
  isLive?: boolean;
}

export default function AmazonProductCard({
  product,
  index,
  region: regionProp,
  liveItem = null,
  alternatives = [],
  variations = [],
  variationDimensions = [],
  isLive = false,
}: AmazonProductCardProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonStoreRegion>("ES");
  const [selectedVariationAsin, setSelectedVariationAsin] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setDetectedRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setDetectedRegion(detail);
    };
    window.addEventListener("qflv-region-change", onChange);
    return () => window.removeEventListener("qflv-region-change", onChange);
  }, []);

  const region = regionProp || detectedRegion;
  const esLive = region === "ES" && isLive && Boolean(liveItem);

  const selectedVariation =
    esLive && variations.length > 1 && selectedVariationAsin
      ? variations.find((v) => v.asin === selectedVariationAsin) || null
      : null;

  const activeImageUrl = esLive
    ? selectedVariation?.image_url ||
      liveItem?.image_large_url ||
      liveItem?.image_medium_url ||
      null
    : null;

  useEffect(() => {
    setImgFailed(false);
  }, [activeImageUrl]);

  const activePriceDisplay = esLive
    ? selectedVariation?.price_display ?? liveItem?.price_display ?? null
    : null;
  const activeListPriceDisplay = esLive
    ? selectedVariation?.list_price_display ?? liveItem?.list_price_display ?? null
    : null;
  const activeSavingsPct = esLive
    ? selectedVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const activeInStock = esLive
    ? selectedVariation
      ? selectedVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;
  const activeOutOfStock = esLive
    ? selectedVariation
      ? selectedVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;
  const activeLiveUrl = esLive
    ? selectedVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;
  const activeAsinES =
    esLive ? selectedVariation?.asin || liveItem?.asin || product.asinES : product.asinES;

  const showLivePriceBlock = Boolean(esLive && activePriceDisplay);
  const inStockAlternatives = esLive
    ? alternatives.filter(
        (alt) =>
          alt.in_stock &&
          !alt.is_out_of_stock &&
          alt.asin !== (selectedVariation?.asin || liveItem?.asin)
      )
    : [];

  const formattedFetchedAt = showLivePriceBlock
    ? formatAmazonTimestamp(liveItem?.fetched_at)
    : "";

  return (
    <article className="qflv-card rounded-3xl border border-[#cbe3e8] bg-white p-5 sm:p-6 shadow-xs">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-start">
          {activeImageUrl && !imgFailed && (
            <a
              href={activeLiveUrl || "#"}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="flex h-36 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#cbe3e8] bg-white p-3 sm:h-32 sm:w-32"
              aria-label={`Ver imagen de ${product.name} en Amazon España`}
            >
              <img
                src={activeImageUrl}
                alt={liveItem?.title || product.name}
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="max-h-full max-w-full object-contain transition-transform duration-200 hover:scale-105"
              />
            </a>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {typeof index === "number" && (
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0d2b36] font-mono text-xs font-extrabold text-[#9ad7e0]">
                  #{index + 1}
                </span>
              )}
              {product.badge && (
                <span className="inline-flex rounded-full bg-[#9ad7e0]/55 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#0d2b36]">
                  {product.badge}
                </span>
              )}
              {showLivePriceBlock && activeInStock && !activeOutOfStock && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-900">
                  ✓ En stock
                </span>
              )}
              {esLive && activeOutOfStock && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900">
                  ⚠ Temporalmente sin stock
                </span>
              )}
            </div>

            <h3 className="mt-2.5 font-display text-xl font-black tracking-tight text-[#0d2b36]">
              {product.name}
            </h3>
            <p className="mt-1 text-xs font-semibold text-[#0e7c95]">
              Ideal para: <span className="text-[#0d2b36]">{product.bestFor}</span>
            </p>

            {/* Strict Hybrid Mode: EUR live pricing ONLY in ES with live === true && price_display */}
            {showLivePriceBlock && (
              <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                <span className="font-display text-2xl font-black tracking-tight text-[#0d2b36]">
                  {activePriceDisplay}
                </span>
                {activeListPriceDisplay &&
                  activeListPriceDisplay !== activePriceDisplay && (
                    <span className="font-mono text-xs font-semibold text-[#51717d] line-through">
                      {activeListPriceDisplay}
                    </span>
                  )}
                {typeof activeSavingsPct === "number" && activeSavingsPct > 0 && (
                  <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[11px] font-extrabold text-white">
                    -{activeSavingsPct}%
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="shrink-0">
          <AmazonButton
            queryES={product.queryES}
            queryUS={product.queryUS}
            asinES={activeAsinES}
            asinUS={product.asinUS}
            liveUrl={activeLiveUrl}
            priceDisplay={showLivePriceBlock ? activePriceDisplay : null}
            regionOverride={region}
          />
        </div>
      </div>

      {/* Out-of-stock Amber Alert + Automatic In-Stock Alternatives */}
      {esLive && activeOutOfStock && (
        <div className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-4">
          <p className="text-xs font-extrabold text-amber-950">
            ⚠ Temporalmente sin stock en Amazon España
          </p>
          <p className="mt-1 text-xs text-amber-900">
            Este formato concreto figura sin disponibilidad ahora mismo.{" "}
            {inStockAlternatives.length > 0
              ? "Aquí tienes alternativas verificadas en stock:"
              : "Puedes comprobar otros vendedores o packs compatibles en Amazon:"}
          </p>
          {inStockAlternatives.length > 0 && (
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {inStockAlternatives.slice(0, 2).map((alt) => (
                <a
                  key={alt.asin}
                  href={
                    alt.detail_page_url ||
                    `https://www.amazon.es/dp/${alt.asin}?tag=${alt.partner_tag}`
                  }
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-amber-200 bg-white p-2.5 transition-colors hover:border-[#0d2b36]"
                >
                  {(alt.image_medium_url || alt.image_large_url) && (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#e1eff2] bg-white p-1">
                      <img
                        src={alt.image_medium_url || alt.image_large_url || ""}
                        alt={alt.title || "Alternativa en stock"}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-[11px] font-bold leading-snug text-[#0d2b36]">
                      {alt.title || "Alternativa compatible en Amazon"}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      {alt.price_display && (
                        <span className="font-mono text-xs font-black text-[#0d2b36]">
                          {alt.price_display}
                        </span>
                      )}
                      <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-900">
                        ✓ En stock
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Interactive GetVariations Selector (ES live when variations.length > 1) */}
      {esLive && variations.length > 1 && (
        <div className="mt-4 rounded-2xl border border-[#cbe3e8] bg-[#f3f9fa] p-3.5">
          <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#2c4e5a]">
            Opciones disponibles en Amazon España
            {variationDimensions.length > 0
              ? ` (${variationDimensions.join(" / ")})`
              : ""}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {variations.slice(0, 6).map((v) => {
              const isSelected =
                (selectedVariationAsin || liveItem?.asin) === v.asin;
              return (
                <button
                  key={v.asin}
                  type="button"
                  onClick={() => setSelectedVariationAsin(v.asin)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#0d2b36] bg-[#0d2b36] text-[#f3f9fa] shadow-xs"
                      : v.is_out_of_stock
                        ? "border-amber-200 bg-white/70 text-[#51717d] opacity-75 hover:border-amber-400"
                        : "border-[#cbe3e8] bg-white text-[#0d2b36] hover:border-[#0e7c95]"
                  }`}
                >
                  <span className="max-w-[160px] truncate">{v.label}</span>
                  {v.price_display && (
                    <span
                      className={`font-mono text-[10px] ${
                        isSelected ? "text-[#9ad7e0]" : "text-[#0e7c95]"
                      }`}
                    >
                      {v.price_display}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {(product.technology || product.certifications || product.capacityOrLife) && (
        <div className="mt-4 grid gap-2 rounded-2xl bg-[#f3f9fa] p-3.5 sm:grid-cols-3">
          {product.technology && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#51717d]">
                Tecnología / Etapa
              </span>
              <span className="text-xs font-bold text-[#0d2b36]">{product.technology}</span>
            </div>
          )}
          {product.certifications && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#51717d]">
                Certificación / Norma
              </span>
              <span className="text-xs font-bold text-[#0d2b36]">{product.certifications}</span>
            </div>
          )}
          {product.capacityOrLife && (
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#51717d]">
                Capacidad / Vida Útil
              </span>
              <span className="text-xs font-bold text-[#0d2b36]">{product.capacityOrLife}</span>
            </div>
          )}
        </div>
      )}

      <p className="mt-4 text-sm leading-relaxed text-[#203d47]">{product.analysis}</p>

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.keySpecs.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-[#cbe3e8] bg-[#f3f9fa] px-3 py-1 font-mono text-[11px] font-semibold text-[#2c4e5a]"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900/10 bg-emerald-50/75 p-3.5">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-emerald-900">
            ✓ Puntos Fuertes
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-emerald-950">
            {product.pros.map((pro) => (
              <li key={pro} className="flex gap-2">
                <span className="font-bold text-emerald-700">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-amber-900/10 bg-amber-50/75 p-3.5">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
            ✕ A Tener en Cuenta
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-amber-950">
            {product.cons.map((con) => (
              <li key={con} className="flex gap-2">
                <span className="font-bold text-amber-700">−</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#e1eff2] pt-4">
        <span className="text-[11px] text-[#51717d]">
          {formattedFetchedAt
            ? `Precio y disponibilidad en Amazon.es actualizados el ${formattedFetchedAt} (sujetos a cambios).`
            : "Enlace de afiliado Amazon con detección automática España / USA-Latam"}
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={activeAsinES}
          asinUS={product.asinUS}
          liveUrl={activeLiveUrl}
          priceDisplay={showLivePriceBlock ? activePriceDisplay : null}
          regionOverride={region}
          compact
        />
      </div>
    </article>
  );
}
