"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qflv-region-change", onChange);
    return () => window.removeEventListener("qflv-region-change", onChange);
  }, []);

  const toggleRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    setUserAmazonRegion(next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#0d2b36]/10 bg-[#f3f9fa]/92 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0d2b36] text-xs font-black text-[#9ad7e0] shadow-sm transition-transform group-hover:scale-105">
            💧
          </span>
          <span className="font-display text-xl font-black tracking-tight text-[#0d2b36] lowercase">
            quefiltroleva<span className="text-[#0e7c95]">.com</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          <Link
            href="/buscador/"
            className="rounded-full px-3 py-2 text-xs font-bold text-[#0d2b36] hover:bg-[#9ad7e0]/45 transition-colors"
          >
            Buscador
          </Link>
          <Link
            href="/calculadora/"
            className="rounded-full px-3 py-2 text-xs font-bold text-[#0d2b36] hover:bg-[#9ad7e0]/45 transition-colors"
          >
            Calculadora
          </Link>
          <Link
            href="/categoria/filtros-refrigerador/"
            className="rounded-full px-3 py-2 text-xs font-bold text-[#2c4e5a] hover:bg-[#9ad7e0]/45 hover:text-[#0d2b36] transition-colors"
          >
            Frigoríficos
          </Link>
          <Link
            href="/categoria/jarras-dispensadores/"
            className="rounded-full px-3 py-2 text-xs font-bold text-[#2c4e5a] hover:bg-[#9ad7e0]/45 hover:text-[#0d2b36] transition-colors"
          >
            Jarras
          </Link>
          <Link
            href="/categoria/osmosis-inversa/"
            className="rounded-full px-3 py-2 text-xs font-bold text-[#2c4e5a] hover:bg-[#9ad7e0]/45 hover:text-[#0d2b36] transition-colors"
          >
            Ósmosis
          </Link>
          <Link
            href="/categoria/filtros-cafeteras-electrodomesticos/"
            className="rounded-full px-3 py-2 text-xs font-bold text-[#2c4e5a] hover:bg-[#9ad7e0]/45 hover:text-[#0d2b36] transition-colors"
          >
            Cafeteras
          </Link>
          <Link
            href="/guias/"
            className="rounded-full px-3 py-2 text-xs font-bold text-[#2c4e5a] hover:bg-[#9ad7e0]/45 hover:text-[#0d2b36] transition-colors"
          >
            Guías
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="inline-flex items-center rounded-full border border-[#0d2b36]/15 bg-[#e5f3f6] p-0.5 text-[11px] font-bold"
            role="group"
            aria-label="Tienda Amazon preferida"
          >
            <button
              type="button"
              onClick={() => toggleRegion("ES")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "ES"
                  ? "bg-[#0d2b36] text-[#f3f9fa]"
                  : "text-[#2c4e5a] hover:text-[#0d2b36]"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => toggleRegion("US")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "US"
                  ? "bg-[#0d2b36] text-[#f3f9fa]"
                  : "text-[#2c4e5a] hover:text-[#0d2b36]"
              }`}
            >
              US/Latam
            </button>
          </div>

          <button
            type="button"
            onClick={() => openChat()}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#0d2b36] px-4 py-2 text-xs font-extrabold text-[#f3f9fa] hover:bg-[#174657] transition-colors cursor-pointer"
          >
            <span>💬</span>
            <span>Asesor</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Abrir menú"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0d2b36]/15 bg-white text-sm font-bold text-[#0d2b36] lg:hidden cursor-pointer"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#0d2b36]/10 bg-[#f3f9fa] px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-2 text-sm font-bold text-[#0d2b36]">
            <Link href="/buscador/" onClick={() => setMenuOpen(false)} className="rounded-xl bg-[#9ad7e0]/50 px-3.5 py-2.5">
              🔍 Buscador de Compatibilidad de Filtros
            </Link>
            <Link href="/calculadora/" onClick={() => setMenuOpen(false)} className="rounded-xl bg-[#e5f3f6] px-3.5 py-2.5">
              🧮 Calculadora de Costo Mensual y Anual
            </Link>
            <Link href="/categoria/filtros-refrigerador/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              ❄️ Filtros para Frigoríficos OEM
            </Link>
            <Link href="/categoria/jarras-dispensadores/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🫗 Jarras y Dispensadores
            </Link>
            <Link href="/categoria/osmosis-inversa/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              💧 Sistemas de Ósmosis Inversa
            </Link>
            <Link href="/categoria/filtros-grifo-bajo-fregadero/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🚰 Filtros de Grifo y Bajo Fregadero
            </Link>
            <Link href="/categoria/filtros-cafeteras-electrodomesticos/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              ☕ Filtros para Cafeteras
            </Link>
            <Link href="/categoria/filtros-ducha-hogar/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🚿 Filtros de Ducha y Toda la Casa
            </Link>
            <Link href="/guias/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              📚 Todas las Guías
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
