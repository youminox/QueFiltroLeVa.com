# QueFiltroLeVa.com

Guía técnica en español especializada en sistemas de filtración de agua para hogares y oficinas: buscador interactivo de compatibilidad OEM/NSF por marca y modelo (Samsung, LG, Bosch, Siemens, Whirlpool, GE, Frigidaire, Brita, Philips, Waterdrop, De'Longhi, Jura), calculadora del costo mensual y anual de mantenimiento frente al agua embotellada y comparativas reales en Amazon España (`charlielingan-21`) y Amazon USA/Latinoamérica (`charlielingan-20`).

## Arquitectura y Contenido
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Lenis + Vercel ISR (`revalidate = 86400`).
- **Diseño Home:** Adaptación Aqua-Glacier del estilo Juno (`motionsites.ai/design/protein-iced-tea`) + ingeniería de retención (`prunex1.com`).
- **Artículos totales:** 220 únicos y sin canibalización (120 transaccionales + 100 informativos basados en tendencias Google Trends 2025–2026).
- **Imágenes WebP:** 20 fotografías realistas `< 100 KB` (`840×560`) exclusivamente en artículos transaccionales destacados de la Ola Inicial.
- **Bóveda ISR (`revalidate = 86400`, costo $0):** 44 artículos activos Día 1 (20%) + 176 artículos en bóveda (80%) liberados automáticamente día a día (20% mensual = 44 artículos/mes durante 120 días).
- **Chat Técnico Online:** Modelo `gpt-4o-mini` 100% en español conectado a Supabase (`quefiltroleva-chat`) e integrado en `charlielingan.com/admin`.

## Comandos Útiles
- `node scripts/manage_vault.mjs status` — Ver estado de artículos activos vs bóveda y calendario mensual.
- `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente un lote de bóveda.
- `node scripts/validate-seo-plan.mjs` — Auditar mapa SEO anti-canibalización y enlaces futuros.
- `node scripts/validate-articles.mjs` — Validar conteo de palabras, tablas, productos Amazon, FAQs y cero clichés.
- `node scripts/audit-site.mjs` — Auditoría integral SEO, imágenes `< 100 KB`, AdSense, Amazon y página de propietario.

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Perú — `info@charlielingan.com`).
