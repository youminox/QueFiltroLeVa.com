const TICKER_ITEMS = [
  "SAMSUNG HAF-CIN (DA29-00020B) & HAF-QIN",
  "LG LT1000P (ADQ74793501) & LT700P",
  "BRITA MAXTRA PRO ALL-IN-1 & LIMESCALE",
  "WATERDROP G3P600 & G3P800 TANKLESS RO",
  "BOSCH ULTRACLARITY PRO (11032531)",
  "PHILIPS MICRO X-CLEAN & AQUACLEAN CA6903",
  "WHIRLPOOL EVERYDROP FILTER 1 / 2 / 4",
  "BLUEVUA RO100ROPOT ÓSMOSIS SIN OBRAS",
  "CERTIFICACIÓN NSF/ANSI 42 · 53 · 58 · 401",
  "REDUCCIÓN PFAS, MICROPLÁSTICOS Y CAL",
];

export default function CurvedMarqueeDivider() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="relative overflow-hidden bg-[#f3f9fa]">
      {/* Top aqua extension smoothly arched by the deep ocean ribbon */}
      <div className="h-8 bg-[#9ad7e0]" aria-hidden="true" />

      {/* Arched Deep Ocean Ribbon inspired by Juno's curved marquee divider */}
      <div className="relative -mt-6">
        <div
          className="relative -mx-8 -rotate-1 bg-[#0d2b36] py-4 shadow-md sm:py-5"
          style={{ borderRadius: "100% 100% 0 0 / 28px 28px 0 0" }}
        >
          <div className="juno-marquee-track flex items-center gap-8 whitespace-nowrap font-display text-sm font-black uppercase tracking-wider text-[#f3f9fa] sm:text-base">
            {repeated.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="text-[#9ad7e0]">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Handwritten annotation + curved arrow pointing downward */}
      <div className="wrap pt-5 text-center">
        <p className="font-script-note text-2xl font-bold text-[#0d2b36] sm:text-3xl">
          acierta con el código OEM y ahorra cientos de euros al año
        </p>
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          className="mx-auto mt-1 text-[#0d2b36]"
          aria-hidden="true"
        >
          <path
            d="M16 4C14 12 18 19 16 27M16 27L10 21M16 27L22 21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
