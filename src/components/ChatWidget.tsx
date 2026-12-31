"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import { formatAmazonTimestamp } from "@/lib/amazon-creators-client";

interface ChatRecommendedProduct {
  id?: string;
  asin?: string | null;
  title: string;
  badge?: string | null;
  reason?: string | null;
  category?: string | null;
  url: string;
  image_url?: string | null;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean;
  is_out_of_stock?: boolean;
  live?: boolean;
  country?: string;
  fetched_at?: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asistente técnico de QueFiltroLeVa.com. Dime la marca y modelo de tu frigorífico (Samsung, LG, Bosch, Whirlpool, GE), jarra (Brita, Waterdrop, Philips), cafetera o sistema de ósmosis inversa y te indico el filtro exacto y sus equivalentes NSF.";

const INITIAL_SUGGESTIONS = [
  "¿Qué filtro lleva mi frigorífico Samsung HAF-CIN o HAF-QIN?",
  "¿Brita Maxtra Pro All-in-1 o Limescale Expert para agua dura?",
  "¿Qué ósmosis inversa sin tanque conviene más: Waterdrop G3P600 o G2P600?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("qflv-visitor");
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegionChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qflv-region-change", onRegionChange);

    try {
      let vid = localStorage.getItem("qflv_visitor_id");
      if (!vid) {
        vid = `qflv-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("qflv_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener("qflv-region-change", onRegionChange);
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function trackProductClick(prod: ChatRecommendedProduct) {
    try {
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "track_click",
          session_id: sessionId,
          visitor_id: visitorId,
          article_slug: prod.asin || prod.id || "chat-product",
          article_title: prod.title,
          category: prod.category || "chat-amazon-product",
          target_url: prod.url,
          page_url: window.location.href,
        }),
        keepalive: true,
      }).catch(() => {});
    } catch {
      // never interrupt click
    }
  }

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const activeRegion = detectUserAmazonRegion();
    setRegion(activeRegion);
    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          region: activeRegion,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        const recProducts = Array.isArray(data.recommended_products)
          ? (data.recommended_products as ChatRecommendedProduct[])
          : [];
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            recommended_products: recProducts,
          },
        ]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este instante. Prueba en unos segundos o usa nuestro Buscador Interactivo de Filtros arriba.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, consulta nuestro Buscador Interactivo por marca, modelo y código OEM.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="flex h-[540px] w-[375px] max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-3xl border border-[#0d2b36]/15 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#0d2b36] px-4 py-3 text-[#f3f9fa]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#9ad7e0] font-mono text-xs font-black text-[#0d2b36]">
                💧
              </span>
              <div>
                <p className="font-display text-sm font-extrabold leading-tight">
                  Asesor QueFiltroLeVa
                </p>
                <p className="font-mono text-[10px] text-[#9ad7e0]">
                  En línea · Códigos OEM &amp; Amazon {region === "ES" ? "ES" : "US"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
              className="rounded-lg px-2 py-1 text-xs text-[#9ad7e0] hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#f3f9fa] p-3.5 text-xs">
            {messages.map((m, idx) => {
              const products = m.recommended_products || [];
              const liveFetchedIso =
                region === "ES"
                  ? products.find((p) => p.live && p.price_display && p.fetched_at)?.fetched_at
                  : null;
              const liveStamp = liveFetchedIso ? formatAmazonTimestamp(liveFetchedIso) : "";

              return (
                <div key={idx} className="space-y-2">
                  <div
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                        m.role === "user"
                          ? "bg-[#0d2b36] text-[#f3f9fa]"
                          : "border border-[#cbe3e8] bg-white text-[#0d2b36] shadow-xs"
                      }`}
                    >
                      {m.content}
                    </div>
                  </div>

                  {m.role === "assistant" && products.length > 0 && (
                    <div className="space-y-2 pl-1">
                      {products.map((prod, pIdx) => {
                        const imgKey = `${idx}-${pIdx}-${prod.asin || prod.title}`;
                        const showEsLivePrice = Boolean(
                          region === "ES" &&
                            prod.country !== "US" &&
                            prod.live === true &&
                            prod.price_display
                        );
                        const showImg = Boolean(prod.image_url && !brokenImages[imgKey]);

                        return (
                          <div
                            key={imgKey}
                            className="flex items-center gap-2.5 rounded-2xl border border-[#cbe3e8] bg-white p-2.5 shadow-xs"
                          >
                            {showImg && (
                              <a
                                href={prod.url}
                                target="_blank"
                                rel="nofollow sponsored noopener noreferrer"
                                onClick={() => trackProductClick(prod)}
                                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#e1eff2] bg-white p-1"
                              >
                                <img
                                  src={prod.image_url || ""}
                                  alt={prod.title}
                                  loading="lazy"
                                  onError={() =>
                                    setBrokenImages((prev) => ({ ...prev, [imgKey]: true }))
                                  }
                                  className="max-h-full max-w-full object-contain"
                                />
                              </a>
                            )}

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1">
                                {prod.badge && (
                                  <span className="rounded-full bg-[#9ad7e0]/55 px-2 py-0.5 text-[9px] font-extrabold uppercase text-[#0d2b36]">
                                    {prod.badge}
                                  </span>
                                )}
                                {showEsLivePrice && prod.in_stock && !prod.is_out_of_stock && (
                                  <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[9px] font-extrabold text-emerald-900">
                                    ✓ En stock
                                  </span>
                                )}
                                {region === "ES" && prod.live && prod.is_out_of_stock && (
                                  <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] font-extrabold text-amber-900">
                                    Sin stock
                                  </span>
                                )}
                              </div>

                              <p className="mt-1 line-clamp-2 text-[11px] font-extrabold leading-snug text-[#0d2b36]">
                                {prod.title}
                              </p>

                              {prod.reason && (
                                <p className="mt-0.5 line-clamp-1 text-[10px] text-[#51717d]">
                                  {prod.reason}
                                </p>
                              )}

                              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                                {showEsLivePrice ? (
                                  <div className="flex items-baseline gap-1.5">
                                    <span className="font-display text-sm font-black text-[#0d2b36]">
                                      {prod.price_display}
                                    </span>
                                    {prod.list_price_display &&
                                      prod.list_price_display !== prod.price_display && (
                                        <span className="font-mono text-[10px] text-[#51717d] line-through">
                                          {prod.list_price_display}
                                        </span>
                                      )}
                                    {typeof prod.savings_percentage === "number" &&
                                      prod.savings_percentage > 0 && (
                                        <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-white">
                                          -{prod.savings_percentage}%
                                        </span>
                                      )}
                                  </div>
                                ) : (
                                  <span className="text-[10px] font-semibold text-[#51717d]">
                                    {region === "ES" ? "Amazon España" : "Amazon USA/Latam"}
                                  </span>
                                )}

                                <a
                                  href={prod.url}
                                  target="_blank"
                                  rel="nofollow sponsored noopener noreferrer"
                                  onClick={() => trackProductClick(prod)}
                                  className="inline-flex items-center gap-1 rounded-full bg-[#0d2b36] px-2.5 py-1 text-[10px] font-extrabold text-[#f3f9fa] hover:bg-[#174657]"
                                >
                                  <span>Ver en Amazon</span>
                                  <span>→</span>
                                </a>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      {liveStamp && (
                        <p className="px-1 text-[9px] text-[#51717d]">
                          Precios Amazon.es consultados el {liveStamp}.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#cbe3e8] bg-white px-3.5 py-2 text-[#51717d]">
                  Verificando compatibilidad de filtro...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#e1eff2] bg-white px-3 py-2">
              {suggestions.slice(0, 3).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#cbe3e8] bg-[#f3f9fa] px-2.5 py-1 text-[10px] font-bold text-[#0d2b36] hover:bg-[#9ad7e0]/40 text-left cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#cbe3e8] bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: Samsung RS68, LG LT1000P, Brita..."
              className="flex-1 rounded-full border border-[#cbe3e8] bg-[#f3f9fa] px-3.5 py-2 text-xs text-[#0d2b36] outline-none focus:border-[#0e7c95]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-[#0d2b36] px-4 py-2 text-xs font-extrabold text-[#f3f9fa] hover:bg-[#174657] disabled:opacity-40 cursor-pointer"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Abrir chat de compatibilidad de filtros"
          className="inline-flex items-center gap-2.5 rounded-full bg-[#0d2b36] px-5 py-3.5 text-xs font-extrabold text-[#f3f9fa] shadow-xl hover:bg-[#174657] transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#9ad7e0] text-xs text-[#0d2b36]">
            💬
          </span>
          <span>¿Qué filtro lleva tu equipo?</span>
        </button>
      )}
    </div>
  );
}
