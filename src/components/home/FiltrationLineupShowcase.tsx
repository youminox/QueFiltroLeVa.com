import Link from "next/link";

const LINEUP = [
  {
    id: "frigorificos",
    scriptLabel: "Neveras & Cafeteras",
    badge: "OEM · Compatibles NSF 42/53",
    title: "Cartuchos Samsung, LG, Bosch y Café",
    desc: "Códigos exactos HAF-CIN, HAF-QIN, LT1000P, UltraClarity Pro, EveryDrop, AquaClean CA6903 y De'Longhi DLSC002.",
    href: "/categoria/filtros-refrigerador/",
    bg: "bg-[#cde9ef]",
    scale: "lg:scale-95",
    code: "OEM / NSF",
  },
  {
    id: "jarras-grifo",
    scriptLabel: "El favorito sin obras",
    badge: "Jarras · Dispensadores · Grifo",
    title: "Brita, Waterdrop y Philips Water",
    desc: "Jarras de cristal y BPA-free, dispensadores XL para oficina y filtros directos al grifo con cero desperdicio de agua.",
    href: "/categoria/jarras-dispensadores/",
    bg: "bg-[#9ad7e0]",
    scale: "lg:scale-105 lg:-translate-y-3",
    code: "SIN OBRAS",
  },
  {
    id: "osmosis",
    scriptLabel: "Pureza 0.0001 µm",
    badge: "Tankless · Sobremesa · 5–6 Etapas",
    title: "Ósmosis Inversa Doméstica",
    desc: "Waterdrop G3P600/800, Bluevua de sobremesa en cristal, iSpring RCC7AK alcalina, APEC ROES-50 y Frizzlife PD600.",
    href: "/categoria/osmosis-inversa/",
    bg: "bg-[#b9e1d8]",
    scale: "lg:scale-95",
    code: "600–800 GPD",
  },
];

export default function FiltrationLineupShowcase() {
  return (
    <section
      id="formatos-filtracion"
      className="relative overflow-hidden bg-[#f3f9fa] py-16 sm:py-24"
    >
      {/* Subtle corner decorative floating badges inspired by Juno's depth-of-field parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-12 hidden h-16 w-16 items-center justify-center rounded-full bg-[#9ad7e0]/50 font-mono text-xs font-black text-[#0d2b36]/45 blur-[1px] lg:flex"
      >
        NSF 58
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-20 hidden h-20 w-20 items-center justify-center rounded-full bg-[#b9e1d8]/60 font-mono text-xs font-black text-[#0d2b36]/45 blur-[1px] lg:flex"
      >
        0.01µm
      </div>

      <div className="wrap relative z-10">
        {/* Juno Two-Tone Stacked Centered Display Heading */}
        <div className="mx-auto max-w-3xl text-center reveal">
          <h2 className="font-display text-4xl font-black leading-[1.02] tracking-[-0.03em] text-[#0d2b36] sm:text-6xl">
            Filtración a medida, justo como la necesita tu agua.
            <span className="mt-1 block text-[#0e7c95]">
              ¿Qué sistema usas o buscas hoy?
            </span>
          </h2>
        </div>

        {/* 3-Pillar Lineup Showcase with Handwritten Labels + Curved Arrows */}
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
          {LINEUP.map((item, idx) => (
            <div key={item.id} className="flex flex-col items-center">
              <div className="mb-3 flex flex-col items-center">
                <span className="font-script-note text-2xl font-bold text-[#0d2b36]">
                  {item.scriptLabel}
                </span>
                <svg
                  width="36"
                  height="26"
                  viewBox="0 0 36 26"
                  fill="none"
                  className="text-[#0d2b36]"
                  aria-hidden="true"
                >
                  <path
                    d={
                      idx === 0
                        ? "M6 2C12 10 18 16 24 22M24 22L16 21M24 22L23 14"
                        : idx === 2
                          ? "M30 2C24 10 18 16 12 22M12 22L20 21M12 22L13 14"
                          : "M18 2V22M18 22L12 16M18 22L24 16"
                    }
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <Link
                href={item.href}
                className={`qflv-card group flex h-full w-full flex-col justify-between rounded-[2.25rem] ${item.bg} p-7 text-left shadow-md ${item.scale}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/85 px-3 py-1 font-mono text-[11px] font-black text-[#0d2b36]">
                      {item.code}
                    </span>
                    <span className="text-[11px] font-extrabold text-[#0d2b36]/75">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-black tracking-tight text-[#0d2b36] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-[#1a3c47]">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-7 inline-flex items-center gap-2 font-display text-xs font-extrabold uppercase tracking-wider text-[#0d2b36]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0d2b36] text-[#f3f9fa] transition-transform group-hover:translate-x-1">
                    →
                  </span>
                  <span>Explorar comparativas</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
