export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/quefiltroleva-chat";

export const OPEN_CHAT_EVENT = "qflv-open-chat";
export const PREFILL_FINDER_EVENT = "qflv-prefill-finder";

export function openChat(initialPrompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "" },
    })
  );
}

export function scrollToFinder(preset?: {
  query?: string;
  category?: string;
  tab?: "compatibilidad" | "calculadora";
}) {
  if (typeof window === "undefined") return;
  if (preset) {
    window.dispatchEvent(new CustomEvent(PREFILL_FINDER_EVENT, { detail: preset }));
  }
  const el = document.getElementById("buscador-filtros");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = preset?.tab === "calculadora" ? "/calculadora/" : "/buscador/";
  }
}
