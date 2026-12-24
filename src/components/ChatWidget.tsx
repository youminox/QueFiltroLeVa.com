"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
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
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("qflv-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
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
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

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
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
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
        <div className="flex h-[510px] w-[355px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#0d2b36]/15 bg-white shadow-2xl">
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
                  En línea · Códigos OEM &amp; Ósmosis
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
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#0d2b36] text-[#f3f9fa]"
                      : "border border-[#cbe3e8] bg-white text-[#0d2b36] shadow-xs"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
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
