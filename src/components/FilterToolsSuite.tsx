"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  APPLIANCE_CATEGORIES,
  CALCULATOR_PRESETS,
  FILTER_COMPATIBILITY_DB,
  type ApplianceCategory,
} from "@/lib/filter-finder-data";
import AmazonButton from "@/components/AmazonButton";
import { openChat, PREFILL_FINDER_EVENT } from "@/lib/chat-constants";

export default function FilterToolsSuite({
  publishedSlugs,
  defaultTab = "compatibilidad",
}: {
  publishedSlugs: string[];
  defaultTab?: "compatibilidad" | "calculadora";
}) {
  const [activeTab, setActiveTab] = useState<"compatibilidad" | "calculadora">(defaultTab);

  // Finder state
  const [category, setCategory] = useState<"all" | ApplianceCategory>("all");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  // Calculator state
  const [presetId, setPresetId] = useState<string>(CALCULATOR_PRESETS[0].id);
  const [people, setPeople] = useState<number>(3);
  const [litersPerPersonDay, setLitersPerPersonDay] = useState<number>(2);
  const [packPrice, setPackPrice] = useState<number>(CALCULATOR_PRESETS[0].packPriceEur);
  const [unitsPerPack, setUnitsPerPack] = useState<number>(CALCULATOR_PRESETS[0].unitsPerPack);
  const [litersPerFilter, setLitersPerFilter] = useState<number>(CALCULATOR_PRESETS[0].litersPerFilter);
  const [monthsPerFilter, setMonthsPerFilter] = useState<number>(CALCULATOR_PRESETS[0].monthsPerFilter);
  const [bottledPricePerLiter, setBottledPricePerLiter] = useState<number>(0.32);

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    const onPrefill = (ev: Event) => {
      const detail = (ev as CustomEvent<{ query?: string; category?: string; tab?: "compatibilidad" | "calculadora" }>).detail;
      if (detail?.tab) setActiveTab(detail.tab);
      if (detail?.query !== undefined) setQuery(detail.query);
      if (detail?.category) setCategory(detail.category as "all" | ApplianceCategory);
    };
    window.addEventListener(PREFILL_FINDER_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_FINDER_EVENT, onPrefill);
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FILTER_COMPATIBILITY_DB.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      const haystack = `${item.brand} ${item.applianceModels} ${item.oemCode} ${item.compatibleCodes} ${item.categoryLabel} ${item.mountType}`.toLowerCase();
      return q.split(/\s+/).every((token) => haystack.includes(token));
    });
  }, [category, query]);

  const visibleItems = showAll || query.trim().length > 0 ? filteredItems : filteredItems.slice(0, 6);

  const applyPreset = (id: string) => {
    setPresetId(id);
    const p = CALCULATOR_PRESETS.find((x) => x.id === id);
    if (!p) return;
    setPackPrice(p.packPriceEur);
    setUnitsPerPack(p.unitsPerPack);
    setLitersPerFilter(p.litersPerFilter);
    setMonthsPerFilter(p.monthsPerFilter);
  };

  const calc = useMemo(() => {
    const annualLiters = Math.max(100, people * litersPerPersonDay * 365);
    const byVolume = annualLiters / Math.max(20, litersPerFilter);
    const byTime = 12 / Math.max(0.5, monthsPerFilter);
    const filtersPerYear = Math.max(byVolume, byTime);
    const unitPrice = packPrice / Math.max(1, unitsPerPack);
    const annualCost = filtersPerYear * unitPrice;
    const monthlyCost = annualCost / 12;
    const costPerLiter = annualCost / annualLiters;
    const bottledAnnualCost = annualLiters * bottledPricePerLiter;
    const annualSavings = Math.max(0, bottledAnnualCost - annualCost);
    const bottlesAvoided = Math.round(annualLiters / 1.5);
    const limitingFactor = byVolume >= byTime ? "volumen de consumo (litros)" : "higiene / tiempo máximo (meses)";

    return {
      annualLiters,
      filtersPerYear,
      unitPrice,
      annualCost,
      monthlyCost,
      costPerLiter,
      bottledAnnualCost,
      annualSavings,
      bottlesAvoided,
      limitingFactor,
    };
  }, [people, litersPerPersonDay, packPrice, unitsPerPack, litersPerFilter, monthsPerFilter, bottledPricePerLiter]);

  const activePreset = CALCULATOR_PRESETS.find((x) => x.id === presetId);

  return (
    <section id="buscador-filtros" className="scroll-mt-20 py-14 sm:py-20">
      <div className="wrap">
        <div className="rounded-[2.5rem] border border-[#cbe3e8] bg-white p-6 sm:p-10 shadow-[0_24px_55px_-28px_rgba(13,43,54,0.22)]">
          {/* Header + Dual Tool Tabs */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="font-script-note text-2xl font-bold text-[#0e7c95]">
                herramientas interactivas gratuitas
              </span>
              <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#0d2b36] sm:text-4xl">
                {activeTab === "compatibilidad"
                  ? "Buscador de Compatibilidad: ¿Qué Filtro Le Va?"
                  : "Calculadora de Costo Mensual y Anual de Filtración"}
              </h2>
              <p className="mt-2 text-sm text-[#2c4e5a]">
                {activeTab === "compatibilidad"
                  ? "Escribe tu marca (Samsung, LG, Bosch, Brita, Philips, Waterdrop, De'Longhi...) o el código de tu nevera, jarra o cafetera para ver el cartucho OEM y su equivalente certificado NSF."
                  : "Calcula cuánto cuesta realmente mantener tu jarra, filtro de grifo, frigorífico o sistema de ósmosis inversa al mes y al año, y cuánto ahorras frente al agua embotellada."}
              </p>
            </div>

            <div
              className="inline-flex rounded-full border border-[#cbe3e8] bg-[#e5f3f6] p-1 self-start"
              role="tablist"
              aria-label="Herramientas de QueFiltroLeVa"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "compatibilidad"}
                onClick={() => setActiveTab("compatibilidad")}
                className={`rounded-full px-5 py-2.5 text-xs font-extrabold transition-all cursor-pointer ${
                  activeTab === "compatibilidad"
                    ? "bg-[#0d2b36] text-[#f3f9fa] shadow-sm"
                    : "text-[#2c4e5a] hover:text-[#0d2b36]"
                }`}
              >
                🔍 Buscador OEM / NSF
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "calculadora"}
                onClick={() => setActiveTab("calculadora")}
                className={`rounded-full px-5 py-2.5 text-xs font-extrabold transition-all cursor-pointer ${
                  activeTab === "calculadora"
                    ? "bg-[#0d2b36] text-[#f3f9fa] shadow-sm"
                    : "text-[#2c4e5a] hover:text-[#0d2b36]"
                }`}
              >
                🧮 Calculadora de Costo
              </button>
            </div>
          </div>

          {activeTab === "compatibilidad" ? (
            <div className="mt-8 space-y-6">
              {/* Search Bar + Category Pills */}
              <div className="grid gap-4 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <label htmlFor="filter-search-input" className="sr-only">
                    Buscar por marca, modelo de electrodoméstico o código de filtro
                  </label>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base">
                      🔍
                    </span>
                    <input
                      id="filter-search-input"
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Ej: Samsung DA29, LG LT1000P, Bosch 11032531, Brita Marella, AquaClean, Waterdrop G3P600..."
                      className="w-full rounded-full border-2 border-[#cbe3e8] bg-[#f3f9fa] py-3.5 pl-11 pr-10 text-sm font-medium text-[#0d2b36] outline-none transition-colors focus:border-[#0e7c95] focus:bg-white"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => setQuery("")}
                        aria-label="Limpiar búsqueda"
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full bg-[#cbe3e8] px-2 py-0.5 text-xs font-bold text-[#0d2b36] hover:bg-[#9ad7e0] cursor-pointer"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 lg:col-span-5 lg:justify-end">
                  {["Samsung HAF-CIN", "LG LT1000P", "Brita Maxtra Pro", "Waterdrop G3P600", "AquaClean"].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => {
                        setCategory("all");
                        setQuery(chip);
                      }}
                      className="rounded-full border border-[#cbe3e8] bg-[#f3f9fa] px-3 py-1.5 text-[11px] font-bold text-[#0d2b36] hover:bg-[#9ad7e0]/45 transition-colors cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {APPLIANCE_CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCategory(c.id)}
                    className={`rounded-full px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                      category === c.id
                        ? "bg-[#0d2b36] text-[#f3f9fa]"
                        : "bg-[#e5f3f6] text-[#2c4e5a] hover:bg-[#9ad7e0]/60 hover:text-[#0d2b36]"
                    }`}
                  >
                    {c.icon} {c.label}
                  </button>
                ))}
              </div>

              {/* Results Grid */}
              <div className="flex items-center justify-between text-xs font-bold text-[#51717d]">
                <span>
                  Mostrando {visibleItems.length} de {filteredItems.length} sistemas verificados
                </span>
                {filteredItems.length > 6 && !query.trim() && (
                  <button
                    type="button"
                    onClick={() => setShowAll((v) => !v)}
                    className="text-[#0e7c95] underline hover:text-[#0d2b36] cursor-pointer"
                  >
                    {showAll ? "Mostrar menos" : `Ver los ${filteredItems.length} resultados`}
                  </button>
                )}
              </div>

              {visibleItems.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-[#9ad7e0] bg-[#f3f9fa] p-8 text-center">
                  <p className="font-display text-lg font-black text-[#0d2b36]">
                    No encontramos ese código exacto en la vista rápida
                  </p>
                  <p className="mt-2 text-xs text-[#2c4e5a]">
                    Pregúntale directamente a nuestro Asesor Técnico online indicando la marca y la etiqueta lateral de tu equipo.
                  </p>
                  <button
                    type="button"
                    onClick={() => openChat(`¿Qué filtro de agua compatible lleva mi equipo: ${query}?`)}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0d2b36] px-5 py-2.5 text-xs font-extrabold text-[#f3f9fa] hover:bg-[#174657] cursor-pointer"
                  >
                    💬 Consultar al Asesor Técnico
                  </button>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {visibleItems.map((item) => {
                    const hasPublishedGuide = Boolean(item.guideSlug && publishedSet.has(item.guideSlug));
                    return (
                      <div
                        key={item.id}
                        className="qflv-card flex flex-col justify-between rounded-3xl border border-[#cbe3e8] bg-[#f3f9fa]/70 p-5"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="rounded-full bg-[#0d2b36] px-3 py-1 font-mono text-[10px] font-extrabold uppercase text-[#9ad7e0]">
                              {item.brand} · {item.categoryLabel}
                            </span>
                            <span className="font-mono text-[11px] font-bold text-[#0e7c95]">
                              Cada {item.serviceLifeMonths} mes{item.serviceLifeMonths === 1 ? "" : "es"} · {item.serviceLifeLiters.toLocaleString("es-ES")} L
                            </span>
                          </div>

                          <h3 className="mt-3 font-display text-lg font-black leading-snug text-[#0d2b36]">
                            OEM: {item.oemCode}
                          </h3>
                          <p className="mt-1 text-xs text-[#2c4e5a]">
                            <strong className="text-[#0d2b36]">Equipos:</strong> {item.applianceModels}
                          </p>

                          <div className="mt-3 space-y-1.5 rounded-2xl bg-white p-3 text-xs">
                            <p className="text-[#203d47]">
                              <strong className="text-[#0e7c95]">Compatibles NSF:</strong> {item.compatibleCodes}
                            </p>
                            <p className="text-[#203d47]">
                              <strong className="text-[#0d2b36]">Encastre / Rosca:</strong> {item.mountType}
                            </p>
                            <p className="text-[#203d47]">
                              <strong className="text-[#0d2b36]">Certificación:</strong> {item.certifications}
                            </p>
                          </div>

                          <p className="mt-2.5 text-[11px] leading-relaxed text-[#51717d]">
                            💡 <strong>Consejo de cambio:</strong> {item.resetTip}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#cbe3e8] pt-3.5">
                          {hasPublishedGuide ? (
                            <Link
                              href={`/${item.guideSlug}/`}
                              className="text-xs font-extrabold text-[#0e7c95] underline decoration-[#0e7c95]/40 underline-offset-4 hover:text-[#0d2b36]"
                            >
                              Ver análisis completo →
                            </Link>
                          ) : (
                            <button
                              type="button"
                              onClick={() => openChat(`Necesito confirmar si ${item.oemCode} sirve para mi ${item.brand}`)}
                              className="text-xs font-bold text-[#2c4e5a] hover:text-[#0d2b36] cursor-pointer"
                            >
                              💬 Confirmar modelo
                            </button>
                          )}
                          <AmazonButton
                            queryES={item.queryES}
                            queryUS={item.queryUS}
                            label="Ver filtro en Amazon"
                            compact
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            /* TAB 2: CALCULADORA INTERACTIVA DE COSTO MENSUAL Y ANUAL */
            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <div>
                  <label className="block font-display text-xs font-black uppercase tracking-wider text-[#0d2b36]">
                    1. Elige un perfil de sistema (o personaliza los valores)
                  </label>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {CALCULATOR_PRESETS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => applyPreset(p.id)}
                        className={`rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                          presetId === p.id
                            ? "border-[#0d2b36] bg-[#9ad7e0]/45 shadow-xs"
                            : "border-[#cbe3e8] bg-[#f3f9fa] hover:border-[#0e7c95]"
                        }`}
                      >
                        <p className="text-xs font-black text-[#0d2b36]">{p.label}</p>
                        <p className="mt-0.5 font-mono text-[10px] text-[#51717d]">
                          {p.category} · {p.packPriceEur} €/$ ({p.unitsPerPack} ud.)
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 rounded-3xl border border-[#cbe3e8] bg-[#f3f9fa] p-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="calc-people" className="block text-xs font-extrabold text-[#0d2b36]">
                      Personas en casa / oficina: <span className="text-[#0e7c95]">{people}</span>
                    </label>
                    <input
                      id="calc-people"
                      type="range"
                      min={1}
                      max={15}
                      value={people}
                      onChange={(e) => setPeople(Number(e.target.value))}
                      className="mt-2 w-full accent-[#0d2b36]"
                    />
                  </div>

                  <div>
                    <label htmlFor="calc-lpd" className="block text-xs font-extrabold text-[#0d2b36]">
                      Litros/día por persona (beber+cocinar): <span className="text-[#0e7c95]">{litersPerPersonDay} L</span>
                    </label>
                    <input
                      id="calc-lpd"
                      type="range"
                      min={1}
                      max={5}
                      step={0.5}
                      value={litersPerPersonDay}
                      onChange={(e) => setLitersPerPersonDay(Number(e.target.value))}
                      className="mt-2 w-full accent-[#0d2b36]"
                    />
                  </div>

                  <div>
                    <label htmlFor="calc-price" className="block text-xs font-extrabold text-[#0d2b36]">
                      Precio del pack de recambios (€ o USD)
                    </label>
                    <input
                      id="calc-price"
                      type="number"
                      min={5}
                      max={600}
                      value={packPrice}
                      onChange={(e) => setPackPrice(Math.max(1, Number(e.target.value)))}
                      className="mt-1.5 w-full rounded-xl border border-[#cbe3e8] bg-white px-3 py-2 text-sm font-bold text-[#0d2b36]"
                    />
                  </div>

                  <div>
                    <label htmlFor="calc-units" className="block text-xs font-extrabold text-[#0d2b36]">
                      Cartuchos incluidos en el pack
                    </label>
                    <input
                      id="calc-units"
                      type="number"
                      min={1}
                      max={24}
                      value={unitsPerPack}
                      onChange={(e) => setUnitsPerPack(Math.max(1, Number(e.target.value)))}
                      className="mt-1.5 w-full rounded-xl border border-[#cbe3e8] bg-white px-3 py-2 text-sm font-bold text-[#0d2b36]"
                    />
                  </div>

                  <div>
                    <label htmlFor="calc-liters" className="block text-xs font-extrabold text-[#0d2b36]">
                      Capacidad por filtro (Litros)
                    </label>
                    <input
                      id="calc-liters"
                      type="number"
                      min={30}
                      max={50000}
                      value={litersPerFilter}
                      onChange={(e) => setLitersPerFilter(Math.max(20, Number(e.target.value)))}
                      className="mt-1.5 w-full rounded-xl border border-[#cbe3e8] bg-white px-3 py-2 text-sm font-bold text-[#0d2b36]"
                    />
                  </div>

                  <div>
                    <label htmlFor="calc-months" className="block text-xs font-extrabold text-[#0d2b36]">
                      Cambio máximo por higiene (Meses)
                    </label>
                    <input
                      id="calc-months"
                      type="number"
                      min={1}
                      max={24}
                      value={monthsPerFilter}
                      onChange={(e) => setMonthsPerFilter(Math.max(1, Number(e.target.value)))}
                      className="mt-1.5 w-full rounded-xl border border-[#cbe3e8] bg-white px-3 py-2 text-sm font-bold text-[#0d2b36]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="calc-bottled" className="block text-xs font-extrabold text-[#0d2b36]">
                      Precio comparativo agua embotellada / garrafa por litro (€/$):{" "}
                      <span className="text-[#0e7c95]">{bottledPricePerLiter.toFixed(2)} /L</span>
                    </label>
                    <input
                      id="calc-bottled"
                      type="range"
                      min={0.15}
                      max={1.2}
                      step={0.05}
                      value={bottledPricePerLiter}
                      onChange={(e) => setBottledPricePerLiter(Number(e.target.value))}
                      className="mt-1.5 w-full accent-[#0d2b36]"
                    />
                  </div>
                </div>
              </div>

              {/* Live Cost Results Panel */}
              <div className="lg:col-span-5">
                <div className="flex h-full flex-col justify-between rounded-[2rem] bg-[#0d2b36] p-6 sm:p-7 text-[#f3f9fa]">
                  <div>
                    <span className="inline-flex rounded-full bg-[#9ad7e0] px-3 py-1 font-mono text-[10px] font-black uppercase text-[#0d2b36]">
                      Resultado en Tiempo Real
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-black text-white">
                      Resumen de Mantenimiento
                    </h3>
                    {activePreset && (
                      <p className="mt-1 text-xs text-[#9ad7e0]">{activePreset.notes}</p>
                    )}

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-white/10 p-4">
                        <span className="block font-mono text-[10px] uppercase text-[#9ad7e0]">
                          Costo Mensual
                        </span>
                        <span className="mt-1 block font-display text-3xl font-black text-white">
                          {calc.monthlyCost.toFixed(2)} €/$
                        </span>
                      </div>
                      <div className="rounded-2xl bg-white/10 p-4">
                        <span className="block font-mono text-[10px] uppercase text-[#9ad7e0]">
                          Costo Anual
                        </span>
                        <span className="mt-1 block font-display text-3xl font-black text-[#9ad7e0]">
                          {calc.annualCost.toFixed(0)} €/$
                        </span>
                      </div>
                      <div className="rounded-2xl bg-white/10 p-3.5">
                        <span className="block font-mono text-[10px] uppercase text-[#cbe3e8]">
                          Costo por Litro
                        </span>
                        <span className="mt-1 block font-display text-xl font-black text-white">
                          {calc.costPerLiter.toFixed(3)} €/$
                        </span>
                      </div>
                      <div className="rounded-2xl bg-white/10 p-3.5">
                        <span className="block font-mono text-[10px] uppercase text-[#cbe3e8]">
                          Recambios / Año
                        </span>
                        <span className="mt-1 block font-display text-xl font-black text-white">
                          {calc.filtersPerYear.toFixed(1)} uds.
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 rounded-2xl border border-[#9ad7e0]/30 bg-[#143d4c] p-4 space-y-2 text-xs">
                      <p className="flex items-center justify-between">
                        <span className="text-[#cbe3e8]">Consumo anual estimado:</span>
                        <strong className="text-white">{calc.annualLiters.toLocaleString("es-ES")} L/año</strong>
                      </p>
                      <p className="flex items-center justify-between">
                        <span className="text-[#cbe3e8]">Gasto equivalente en garrafas:</span>
                        <strong className="text-white">{calc.bottledAnnualCost.toFixed(0)} €/$/año</strong>
                      </p>
                      <p className="flex items-center justify-between border-t border-white/15 pt-2 text-sm">
                        <span className="font-bold text-[#9ad7e0]">Ahorro anual estimado:</span>
                        <strong className="font-display text-lg font-black text-emerald-300">
                          +{calc.annualSavings.toFixed(0)} €/$
                        </strong>
                      </p>
                      <p className="text-[11px] text-[#cbe3e8]">
                        ♻️ Evitas aprox. <strong>{calc.bottlesAvoided.toLocaleString("es-ES")}</strong> botellas plásticas de 1.5L al año. Factor dominante: <strong>{calc.limitingFactor}</strong>.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <AmazonButton
                      queryES="pack ahorro filtros agua Brita Waterdrop NSF"
                      queryUS="water filter replacement value pack NSF"
                      label="Ver packs ahorro en Amazon"
                      className="w-full bg-[#9ad7e0] !text-[#0d2b36] hover:!bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
