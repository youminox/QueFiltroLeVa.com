import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-24 text-center">
      <div className="wrap max-w-xl">
        <span className="inline-flex rounded-full bg-[#9ad7e0]/60 px-4 py-1.5 font-mono text-xs font-extrabold uppercase tracking-wider text-[#0d2b36]">
          Error 404 · Página no encontrada
        </span>
        <h1 className="mt-4 font-display text-4xl font-black tracking-tight text-[#0d2b36] sm:text-5xl">
          No encontramos ese filtro o guía
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#2c4e5a]">
          Usa nuestro Buscador Interactivo de Compatibilidad para localizar el código OEM exacto de tu refrigerador, jarra, cafetera o sistema de ósmosis inversa.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/buscador/"
            className="rounded-full bg-[#0d2b36] px-6 py-3 text-sm font-extrabold text-[#f3f9fa] hover:bg-[#174657] transition-colors"
          >
            🔍 Ir al Buscador de Filtros
          </Link>
          <Link
            href="/"
            className="rounded-full border border-[#0d2b36]/20 bg-white px-6 py-3 text-sm font-extrabold text-[#0d2b36] hover:border-[#0d2b36] transition-colors"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </section>
  );
}
