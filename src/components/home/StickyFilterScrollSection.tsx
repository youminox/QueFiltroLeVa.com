"use client";

import { useEffect, useRef, useState } from "react";

const BENEFIT_CARDS = [
  {
    side: "left",
    tilt: "juno-tilt-left",
    icon: "🔎",
    title: "ENCASTRE EXACTO",
    doodle: "squiggle",
    text: "Un Samsung HAF-CIN no encaja en una carcasa HAF-QIN y un GE RPWFE bloquea el agua sin chip RFID. Te damos el código OEM y el compatible certificado exacto para tu modelo.",
  },
  {
    side: "right",
    tilt: "juno-tilt-right",
    icon: "🛡️",
    title: "CERTIFICACIÓN NSF",
    doodle: "zigzag",
    text: "Separamos filtros realmente certificados bajo NSF/ANSI 42, 53, 58 y 401 de copias sin pruebas de laboratorio, protegiendo tu salud frente a plomo, cloro y fugas de resina.",
  },
  {
    side: "left",
    tilt: "juno-tilt-left",
    icon: "🧪",
    title: "ADIÓS CAL Y PFAS",
    doodle: "heart",
    text: "Ante la Directiva UE 2020/2184 y la dureza del agua en España y Latinoamérica, comparamos qué tecnologías retienen realmente PFAS, microplásticos, nitratos y cal.",
  },
  {
    side: "right",
    tilt: "juno-tilt-right",
    icon: "💰",
    title: "COSTE POR LITRO",
    doodle: "cross",
    text: "Una jarra económica puede salir más cara al año que un filtro bajo fregadero u ósmosis. Nuestra calculadora revela tu gasto mensual real y el ahorro frente a garrafas.",
  },
];

function Doodle({ type }: { type: string }) {
  if (type === "squiggle") {
    return (
      <svg width="42" height="12" viewBox="0 0 42 12" fill="none" aria-hidden="true">
        <path d="M2 7C8 2 14 10 20 6C26 2 32 10 40 5" stroke="#0D2B36" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "zigzag") {
    return (
      <svg width="40" height="12" viewBox="0 0 40 12" fill="none" aria-hidden="true">
        <path d="M2 10L9 2L16 10L23 2L30 10L38 2" stroke="#0D2B36" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === "heart") {
    return (
      <svg width="24" height="20" viewBox="0 0 24 20" fill="none" aria-hidden="true">
        <path d="M12 17.5C12 17.5 3 12 3 6.5C3 3.8 5.2 2 7.6 2C9.4 2 11 3 12 4.6C13 3 14.6 2 16.4 2C18.8 2 21 3.8 21 6.5C21 12 12 17.5 12 17.5Z" stroke="#0D2B36" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 4L16 16M16 4L4 16" stroke="#0D2B36" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function StickyFilterScrollSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [tiltDeg, setTiltDeg] = useState(-8);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
      setTiltDeg(Math.sin(progress * Math.PI * 2) * 11);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="por-que-importa"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#f3f9fa] py-16 sm:py-24"
    >
      {/* Flowing Pure White Wave Path behind the sticky filter cartridge (Juno signature) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M-40 120 C 320 40, 480 340, 740 380 C 1020 420, 1180 180, 1480 260"
          stroke="#FFFFFF"
          strokeWidth="72"
          strokeLinecap="round"
          fill="none"
          opacity="0.92"
        />
        <path
          d="M-60 660 C 280 560, 560 820, 860 720 C 1140 620, 1280 780, 1500 710"
          stroke="#FFFFFF"
          strokeWidth="62"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />
      </svg>

      <div className="wrap relative z-10">
        <div className="text-center mb-10">
          <span className="font-script-note text-2xl font-bold text-[#0e7c95]">
            diseñada para elegir filtro a la primera
          </span>
          <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#0d2b36] sm:text-5xl">
            4 Claves para un Agua Realmente Segura
          </h2>
        </div>

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Alternating Cards (1 & 3) */}
          <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-4">
            {[BENEFIT_CARDS[0], BENEFIT_CARDS[2]].map((card) => (
              <div
                key={card.title}
                className={`${card.tilt} rounded-[2rem] bg-[#9ad7e0] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(13,43,54,0.28)]`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-white drop-shadow-[0_1px_4px_rgba(13,43,54,0.18)] sm:text-3xl">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <Doodle type={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#0d2b36]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          {/* Center Sticky Animated Filter Cartridge (Desktop sticky) */}
          <div className="hidden lg:col-span-4 lg:flex lg:justify-center">
            <div className="sticky top-28 flex flex-col items-center">
              <div
                className="transition-transform duration-150 ease-out"
                style={{ transform: `rotate(${tiltDeg.toFixed(2)}deg)` }}
              >
                <svg
                  width="190"
                  height="310"
                  viewBox="0 0 190 310"
                  fill="none"
                  aria-hidden="true"
                  className="drop-shadow-[0_28px_32px_rgba(13,43,54,0.24)]"
                >
                  <defs>
                    <linearGradient id="stickyAqua" x1="35" y1="30" x2="155" y2="30" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#09485A" />
                      <stop offset="35%" stopColor="#1B99B5" />
                      <stop offset="60%" stopColor="#86DCE8" />
                      <stop offset="100%" stopColor="#0A5469" />
                    </linearGradient>
                    <linearGradient id="stickyDeep" x1="35" y1="120" x2="155" y2="120" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#091F27" />
                      <stop offset="40%" stopColor="#174454" />
                      <stop offset="100%" stopColor="#081C24" />
                    </linearGradient>
                  </defs>
                  <rect x="74" y="10" width="42" height="18" rx="6" fill="#BBD9E0" />
                  <path d="M38 40C38 31 45 25 54 25H136C145 25 152 31 152 40V116H38V40Z" fill="url(#stickyAqua)" />
                  <path d="M38 116H152V274C152 283 145 290 136 290H54C45 290 38 283 38 274V116Z" fill="url(#stickyDeep)" />
                  <rect x="38" y="112" width="114" height="7" fill="#9AD7E0" />
                  <text x="95" y="82" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontSize="15" fontWeight="900">
                    NSF 53·58
                  </text>
                  <text x="95" y="176" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontSize="20" fontWeight="900">
                    quefiltroleva
                  </text>
                  <text x="95" y="204" textAnchor="middle" fill="#9AD7E0" fontFamily="monospace" fontSize="10.5" fontWeight="700">
                    VERIFICADO · 0% FUGAS
                  </text>
                </svg>
              </div>
              <p className="mt-4 font-script-note text-2xl font-bold text-[#0d2b36]">
                pureza verificada en casa
              </p>
            </div>
          </div>

          {/* Right Alternating Cards (2 & 4) */}
          <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-20">
            {[BENEFIT_CARDS[1], BENEFIT_CARDS[3]].map((card) => (
              <div
                key={card.title}
                className={`${card.tilt} rounded-[2rem] bg-[#9ad7e0] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(13,43,54,0.28)]`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-white drop-shadow-[0_1px_4px_rgba(13,43,54,0.18)] sm:text-3xl">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <Doodle type={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#0d2b36]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
