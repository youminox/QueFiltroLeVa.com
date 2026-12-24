"use client";

import Link from "next/link";
import { scrollToFinder } from "@/lib/chat-constants";

export default function HeroJunoStage({
  activeCount,
  imagesCount,
}: {
  activeCount: number;
  imagesCount: number;
}) {
  return (
    <section className="juno-hero pt-6 pb-10 sm:pt-10 sm:pb-14">
      <div className="wrap relative z-10">
        {/* Top oversized lowercase brand wordmark inspired by Juno */}
        <div className="text-center">
          <p className="font-display text-4xl font-black tracking-[-0.05em] text-[#0d2b36] lowercase sm:text-6xl">
            quefiltroleva
          </p>
          <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#1d4857]">
            Guía Técnica en Español · Compatibilidad OEM/NSF &amp; Costo Anual Real
          </p>
        </div>

        {/* Main 2-column Juno composition: White Ring + Tilted 3D Filter Cartridge + 3 Floating Badges (Left) | Stacked Two-Tone Display Headline + CTAs (Right) */}
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Visual Centerpiece */}
          <div className="relative mx-auto flex w-full max-w-[440px] items-center justify-center py-6 lg:col-span-6">
            {/* Handwritten callout + curved arrow (top-left) */}
            <div className="pointer-events-none absolute -top-2 left-2 z-20 sm:left-6">
              <p className="font-script-note text-xl font-bold leading-none text-[#0d2b36] sm:text-2xl">
                Código OEM exacto.
                <br />
                Agua pura sin fugas.
              </p>
              <svg
                width="54"
                height="44"
                viewBox="0 0 54 44"
                fill="none"
                className="mt-1 ml-6 text-[#0d2b36]"
                aria-hidden="true"
              >
                <path
                  d="M8 4C18 14 26 24 22 38M22 38L14 31M22 38L31 32"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Signature Pure White Circular Ring */}
            <div className="relative flex h-[310px] w-[310px] items-center justify-center sm:h-[380px] sm:w-[380px]">
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="176"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="12"
                  className="juno-ring-stroke"
                />
              </svg>

              {/* Centerpiece Tilted 3D Multi-Stage Water Filter Cartridge + Crystalline Droplet */}
              <div className="juno-cartridge-float relative z-10 flex items-center justify-center">
                <svg
                  width="245"
                  height="315"
                  viewBox="0 0 245 315"
                  fill="none"
                  role="img"
                  aria-label="Ilustración 3D de cartucho filtrante de agua multicapa NSF y gota cristalina"
                  className="drop-shadow-[0_24px_30px_rgba(13,43,54,0.28)]"
                >
                  <defs>
                    <linearGradient id="filterCap" x1="65" y1="30" x2="175" y2="30" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#09485A" />
                      <stop offset="35%" stopColor="#1996B2" />
                      <stop offset="60%" stopColor="#7AD6E4" />
                      <stop offset="88%" stopColor="#0E6F87" />
                      <stop offset="100%" stopColor="#073847" />
                    </linearGradient>
                    <linearGradient id="filterBody" x1="62" y1="120" x2="178" y2="120" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#D7EAEE" />
                      <stop offset="28%" stopColor="#FFFFFF" />
                      <stop offset="62%" stopColor="#F1F9FB" />
                      <stop offset="88%" stopColor="#C1DCE3" />
                      <stop offset="100%" stopColor="#9ABEC8" />
                    </linearGradient>
                    <linearGradient id="waterDrop" x1="150" y1="168" x2="225" y2="275" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#E6FBFF" />
                      <stop offset="45%" stopColor="#5ECAE0" />
                      <stop offset="85%" stopColor="#0E7C95" />
                      <stop offset="100%" stopColor="#094454" />
                    </linearGradient>
                  </defs>

                  {/* Twist-Lock Bayonet Nozzle */}
                  <rect x="96" y="12" width="48" height="22" rx="6" fill="#0d2b36" />
                  <rect x="86" y="20" width="68" height="7" rx="3.5" fill="#1996B2" />
                  {/* Seal O-Ring */}
                  <rect x="93" y="34" width="54" height="6" rx="3" fill="#0d2b36" />

                  {/* Main Teal Head Collar */}
                  <path d="M64 56C64 46 72 40 82 40H158C168 40 176 46 176 56V110H64V56Z" fill="url(#filterCap)" />
                  {/* Pure White Cartridge Shell */}
                  <path d="M64 110H176V266C176 276 168 284 158 284H82C72 284 64 276 64 266V110Z" fill="url(#filterBody)" />
                  {/* Subtle Glassy Vertical Specular Highlight */}
                  <rect x="82" y="42" width="13" height="238" rx="6.5" fill="#FFFFFF" opacity="0.32" />
                  {/* Aqua Divider Ring */}
                  <rect x="64" y="106" width="112" height="7" fill="#0d2b36" opacity="0.92" />

                  {/* Clean Technical Band on Cartridge */}
                  <text
                    x="120"
                    y="84"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily="sans-serif"
                    fontSize="14"
                    fontWeight="900"
                    letterSpacing="1.8"
                  >
                    NSF 42·53·58
                  </text>
                  <text
                    x="120"
                    y="164"
                    textAnchor="middle"
                    fill="#0D2B36"
                    fontFamily="sans-serif"
                    fontSize="24"
                    fontWeight="900"
                    letterSpacing="-1"
                  >
                    0.0001 µm
                  </text>
                  <text
                    x="120"
                    y="190"
                    textAnchor="middle"
                    fill="#0E7C95"
                    fontFamily="monospace"
                    fontSize="12"
                    fontWeight="800"
                    letterSpacing="1.2"
                  >
                    CARBÓN + RO
                  </text>
                  <rect x="88" y="206" width="64" height="5" rx="2.5" fill="#9AD7E0" />
                  <rect x="96" y="218" width="48" height="4" rx="2" fill="#0D2B36" opacity="0.2" />

                  {/* Foreground Crystalline Water Droplet Badge */}
                  <g transform="translate(132, 168)">
                    <path
                      d="M48 6C48 6 10 50 10 76C10 97 27 114 48 114C69 114 86 97 86 76C86 50 48 6 48 6Z"
                      fill="url(#waterDrop)"
                      stroke="#FFFFFF"
                      strokeWidth="3.5"
                    />
                    <path
                      d="M32 76C32 87 39 95 48 97"
                      stroke="#FFFFFF"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      opacity="0.85"
                    />
                    <text
                      x="48"
                      y="74"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontFamily="monospace"
                      fontSize="12"
                      fontWeight="900"
                    >
                      H₂O
                    </text>
                    <text
                      x="48"
                      y="88"
                      textAnchor="middle"
                      fill="#E6FBFF"
                      fontFamily="monospace"
                      fontSize="9"
                      fontWeight="700"
                    >
                      PURA
                    </text>
                  </g>
                </svg>
              </div>

              {/* 3 Floating Frosted Circular Stat Badges overlapping the left arc of the white ring */}
              <div className="juno-badge-float-1 absolute -left-2 top-[24%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/85 bg-[#e5f3f6] text-center shadow-lg sm:-left-6 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#0d2b36] sm:text-xl">
                  99.9%
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#2c4e5a]">
                  pureza NSF
                </span>
              </div>

              <div className="juno-badge-float-2 absolute -left-4 top-[53%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/85 bg-[#e5f3f6] text-center shadow-lg sm:-left-8 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#0d2b36] sm:text-xl">
                  150+
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#2c4e5a]">
                  códigos OEM
                </span>
              </div>

              <div className="juno-badge-float-3 absolute left-6 bottom-[1%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/85 bg-[#e5f3f6] text-center shadow-lg sm:left-4 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#0d2b36] sm:text-xl">
                  0%
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#2c4e5a]">
                  error encastre
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Two-Tone Condensed Stacked Display Headline + Copy + Wavy Underline + Pill CTAs */}
          <div className="lg:col-span-6">
            <h1 className="font-display text-5xl font-black uppercase leading-[0.93] tracking-[-0.03em] sm:text-7xl">
              <span className="block text-white drop-shadow-[0_2px_10px_rgba(13,43,54,0.12)]">
                EL FILTRO
              </span>
              <span className="block text-[#0d2b36]">EXACTO PARA</span>
              <span className="block text-[#0d2b36]">TU AGUA</span>
            </h1>

            <p className="mt-5 max-w-lg text-base font-medium leading-relaxed text-[#143744] sm:text-lg">
              Identifica al instante qué filtro o cartucho necesita tu frigorífico Samsung, LG, Bosch o Whirlpool, tu jarra Brita o Philips, tu cafetera o tu equipo de ósmosis inversa, y calcula tu gasto anual real frente al agua embotellada.
            </p>

            {/* Hand-drawn white wavy underline inspired by Juno */}
            <svg
              width="190"
              height="14"
              viewBox="0 0 190 14"
              fill="none"
              className="mt-4 text-white"
              aria-hidden="true"
            >
              <path
                d="M3 8C19 2 35 12 51 7C67 2 83 12 99 7C115 2 131 12 147 7C163 2 177 10 187 6"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToFinder({ tab: "compatibilidad" })}
                className="inline-flex items-center gap-3 rounded-full bg-[#0d2b36] px-6 py-3.5 text-sm font-extrabold text-[#f3f9fa] shadow-lg hover:bg-[#174657] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#9ad7e0] text-xs font-black text-[#0d2b36]">
                  →
                </span>
                <span>Buscar qué filtro le va</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToFinder({ tab: "calculadora" })}
                className="inline-flex items-center gap-2 rounded-full bg-[#e5f3f6] px-5 py-3.5 text-sm font-extrabold text-[#0d2b36] hover:bg-white transition-colors cursor-pointer"
              >
                <span>🧮 Calculadora Anual</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold text-[#194352]">
              <span className="rounded-full bg-white/60 px-3 py-1">
                ✓ {activeCount} guías activas hoy
              </span>
              <span className="rounded-full bg-white/60 px-3 py-1">
                ✓ {imagesCount} comparativas visuales Amazon
              </span>
              <span className="rounded-full bg-white/60 px-3 py-1">
                ✓ España y Latinoamérica
              </span>
            </div>
          </div>
        </div>

        {/* Bottom-pinned Juno-inspired Pill Navigation Strip inside Hero */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#0d2b36]/12 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="#buscador-filtros"
              className="rounded-full bg-[#80c7d3] px-4 py-2 text-xs font-extrabold text-[#0d2b36] hover:bg-[#0d2b36] hover:text-[#f3f9fa] transition-colors"
            >
              Buscador &amp; Calculadora
            </a>
            <a
              href="#por-que-importa"
              className="rounded-full bg-[#80c7d3] px-4 py-2 text-xs font-extrabold text-[#0d2b36] hover:bg-[#0d2b36] hover:text-[#f3f9fa] transition-colors"
            >
              Claves NSF
            </a>
            <a
              href="#formatos-filtracion"
              className="rounded-full bg-[#80c7d3] px-4 py-2 text-xs font-extrabold text-[#0d2b36] hover:bg-[#0d2b36] hover:text-[#f3f9fa] transition-colors"
            >
              Sistemas
            </a>
            <a
              href="#analisis-visuales"
              className="rounded-full bg-[#80c7d3] px-4 py-2 text-xs font-extrabold text-[#0d2b36] hover:bg-[#0d2b36] hover:text-[#f3f9fa] transition-colors"
            >
              Rankings Amazon
            </a>
            <a
              href="#categorias"
              className="rounded-full bg-[#80c7d3] px-4 py-2 text-xs font-extrabold text-[#0d2b36] hover:bg-[#0d2b36] hover:text-[#f3f9fa] transition-colors"
            >
              8 Categorías
            </a>
          </div>
          <Link
            href="/calculadora/"
            className="font-mono text-[11px] font-extrabold text-[#0d2b36] underline decoration-[#0d2b36]/40 underline-offset-4 hover:text-white"
          >
            Calcular ahorro anual frente a garrafas →
          </Link>
        </div>
      </div>
    </section>
  );
}
