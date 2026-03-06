# Arquitectura Técnica — Swadeshi Hotels

## Stack

> **Decisión de arquitectura:** el sitio es un puente de presentación entre el usuario y plataformas externas (BookingExpert, WhatsApp, Instagram, etc.). No hay área de usuario, sesiones ni checkout propio. Astro 5 es la elección correcta: genera HTML estático puro y solo hidrata JavaScript donde existe interactividad real.

| Capa | Tecnología | Versión | Justificación |
|---|---|---|---|
| Framework | **Astro** | 5.x | SSG nativo, zero-JS por defecto, HTML puro → LCP excepcional y SEO perfecto |
| Lenguaje | **TypeScript** | 5.x | Type safety en toda la app |
| Estilos | **Tailwind CSS** | v4 | Mobile-first, zero-runtime CSS, `clamp()` para tipografía fluida |
| Componentes interactivos | **React** (islas) | 19.x | Solo donde hay interactividad real: `SearchWidget`, carousels, menú móvil |
| Animaciones ligeras | **Framer Motion** | 11.x | Transiciones de página, scroll-reveal, stagger de cards (isla React) |
| Animaciones pesadas | **GSAP + ScrollTrigger** | 3.x | Hero parallax, pinned sections (cargado solo client-side) |
| i18n | **astro-i18n** / routing nativo | — | Routing locale (`/it`, `/en`, `/de`, `/fr`), hreflang en `<head>` |
| CMS | **Sanity** | v3 | Headless CMS visual; el cliente edita sin tocar código |
| Imágenes | **@astrojs/image** + Sanity CDN | — | WebP/AVIF automático, lazy load, blur placeholder |
| XML parsing | **fast-xml-parser** | 4.x | Endpoint server-side de Astro → proxy OTA BookingExpert |
| Package manager | **pnpm** | 9.x | Instalaciones rápidas, workspace-ready |
| Deploy | **Netlify** / **Vercel** | — | CDN global, build estático + SSR opcional por página |
| Analytics | **Partytown** + GA4 | — | GA4 en web worker → sin bloqueo del hilo principal |

---

## Estructura de carpetas

```
swadeshi/
├── docs/                          ← Documentación del proyecto (este directorio)
├── public/
│   ├── fonts/                     ← Fuentes locales (self-hosted para performance)
│   └── images/                    ← Imágenes estáticas (logos, fallbacks OG)
├── messages/                      ← Archivos de traducción
│   ├── it.json
│   ├── en.json
│   ├── de.json
│   └── fr.json
├── sanity/                        ← Sanity Studio (app separada)
│   ├── schemas/
│   │   ├── hotel.ts
│   │   ├── offer.ts               ← Enriquecimiento editorial del feed de BE
│   │   ├── wellness.ts
│   │   └── siteSettings.ts
│   └── sanity.config.ts
├── src/
│   ├── i18n/
│   │   ├── config.ts              ← FUENTE DE VERDAD: locales, defaultLocale, labels
│   │   └── utils.ts               ← getLocaleFromURL, useTranslations, getLangFromLocale
│   ├── middleware.ts              ← Detección de locale, redirect /→/it, hreflang
│   ├── pages/                     ← Rutas de Astro (file-based routing)
│   │   ├── [locale]/
│   │   │   ├── index.astro        ← Home
│   │   │   ├── hotels/
│   │   │   │   ├── index.astro    ← Grid de 9 hoteles (Destinazioni)
│   │   │   │   └── [slug].astro  ← Página individual de hotel
│   │   │   ├── offers.astro       ← Listado de ofertas
│   │   │   ├── wellness.astro     ← Relaksasi SPA
│   │   │   ├── events.astro       ← Congresos y eventos
│   │   │   └── careers.astro      ← Lavora con noi
│   │   ├── api/
│   │   │   └── offers.json.ts     ← Endpoint Astro: proxy BE XML → JSON
│   │   ├── sitemap.xml.ts         ← Sitemap dinámico con hreflang alternates
│   │   └── robots.txt.ts
│   ├── components/
│   │   ├── search/                ← SearchWidget (isla React, reutilizable)
│   │   │   ├── SearchWidget.tsx           ← UI (client:load)
│   │   │   ├── SearchWidget.types.ts
│   │   │   ├── useSearchWidget.ts         ← Hook: estado y validación
│   │   │   └── buildBookingUrl.ts         ← Función pura: params → URL BE
│   │   ├── offers/
│   │   │   ├── OfferCard.astro
│   │   │   └── OffersGrid.astro
│   │   ├── hotel/
│   │   │   ├── HotelCard.astro
│   │   │   ├── HotelHero.astro
│   │   │   ├── HotelGallery.tsx           ← Isla React (lightbox interactivo)
│   │   │   └── RoomsCarousel.tsx          ← Isla React (carousel)
│   │   ├── home/
│   │   │   ├── HeroSlider.tsx             ← Isla React (GSAP carousel)
│   │   │   ├── BrandStatement.astro
│   │   │   └── InstagramFeed.astro
│   │   ├── wellness/
│   │   │   ├── SpaHero.astro
│   │   │   └── SpaFeatures.astro
│   │   └── layout/
│   │       ├── Header.astro               ← Markup estático
│   │       ├── MobileNav.tsx              ← Isla React (interactivo)
│   │       ├── Footer.astro
│   │       ├── FloatingWhatsApp.astro
│   │       └── LoadingScreen.tsx          ← Isla React (GSAP progress bar)
│   ├── layouts/
│   │   └── BaseLayout.astro               ← <html>, <head>, fonts, meta, hreflang
│   ├── lib/
│   │   ├── sanity/
│   │   │   ├── client.ts                  ← Cliente Sanity (solo server-side en Astro)
│   │   │   └── queries.ts                 ← GROQ queries tipadas
│   │   ├── bookingexpert/
│   │   │   ├── client.ts                  ← Fetch XML + fast-xml-parser
│   │   │   ├── buildBookingUrl.ts         ← Función pura (reutilizada en isla y endpoint)
│   │   │   └── types.ts
│   │   └── utils/
│   │       ├── dates.ts                   ← Timestamps ms CET
│   │       └── cn.ts                      ← clsx + tailwind-merge
│   └── types/
│       ├── hotel.ts
│       ├── offer.ts
│       └── locale.ts
├── .env                           ← Variables de entorno locales (no commitear)
├── .env.example
├── astro.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── sanity.cli.ts
└── package.json
```

---

## Principios de diseño del código

### SOLID
- **S** — Cada componente/hook tiene una única responsabilidad (`buildBookingUrl` solo construye URLs; `useSearchWidget` solo maneja estado)
- **O** — El `SearchWidget` es extensible vía props sin modificar su núcleo (se puede añadir en cualquier página)
- **L** — Los componentes `OfferCard` / `HotelCard` son intercambiables donde se necesite una "card"
- **I** — Props interfaces separadas por módulo en `*.types.ts`, no un único god-type
- **D** — Los componentes dependen de abstracciones (`Offer`, `Hotel`) no de las respuestas raw de la API

### DRY
- Un único `buildBookingUrl.ts` genera todas las URLs hacia BookingExpert (Home hero, páginas de hotel, página de ofertas)
- Las traducciones se cargan desde `messages/*.json` — cero strings hardcodeados en componentes
- `generateStaticParams` centralizado por locale en `[locale]/layout.tsx`

### KISS
- El `SearchWidget` en Home es idéntico al de hotel — solo cambia el `layoutId` en props
- No se usa estado global (Redux/Zustand) — las páginas son Server Components siempre que sea posible

---

## Estrategia de renderizado

Astro genera todo como **HTML estático en build time** por defecto. Las ofertas de BookingExpert se obtienen en el cliente mediante un `fetch` al endpoint `/api/offers.json` — apropiado para un sitio puente donde no hay usuario autenticado ni carrito.

| Página / Recurso | Estrategia | Cuándo se actualiza |
|---|---|---|
| Home | **SSG** puro | En cada deploy (webhook Sanity) |
| Hotels grid | **SSG** puro | En cada deploy |
| Hotel individual | **SSG** con `getStaticPaths` | En cada deploy |
| Offers page | **SSG** + **fetch client-side** a `/api/offers.json` | Al cargar la página |
| `/api/offers.json` | **SSR endpoint** (Astro API route) | Por request (cacheable via CDN, max-age 3600) |
| Careers | **SSG** puro | En cada deploy |
| Wellness / Events | **SSG** puro | En cada deploy |

> **Ventaja clave:** Al ser HTML estático, el TTFB es < 50ms desde CDN en cualquier página. No hay servidor Node corriendo permanentemente — solo el endpoint `/api/offers.json` necesita SSR.

---

## SEO

- `<BaseLayout.astro>` inyecta `<title>`, `<meta description>`, Open Graph y `<link rel="alternate" hreflang>` en cada página
- `src/pages/sitemap.xml.ts` genera el sitemap dinámicamente con `<xhtml:link>` alternates por locale
- `src/pages/robots.txt.ts` configurado para indexación completa salvo `/api/`
- Fuentes self-hosted en `public/fonts/` con `@font-face` → cero peticiones externas, sin bloqueo de render
- `@astrojs/image` + Sanity CDN para todas las imágenes → WebP/AVIF automático, Core Web Vitals (LCP) optimizado
- Middleware detecta locale y añade header `Link` con hreflang para crawlers

---

## Paleta de colores (basada en identidad visual de Swadeshi)

| Token | Color | Uso |
|---|---|---|
| `brand-primary` | `#1a3a2e` | Verde oscuro — títulos, header |
| `brand-accent` | `#c9a96e` | Dorado — CTAs, highlights, líneas decorativas |
| `brand-sand` | `#f5f0e8` | Arena cálida — fondos de secciones |
| `brand-deep` | `#0d1f1a` | Verde muy oscuro — footer, overlays |
| `brand-white` | `#fafaf8` | Blanco cálido — fondos de cards |

> Los colores exactos se confirmarán con el cliente. Estos son una aproximación basada en la identidad visual del sector hotelero italiano de lujo y la referencia del sitio actual.

---

## Tipografía

| Uso | Fuente | Peso |
|---|---|---|
| Títulos (h1–h3) | **Cormorant Garamond** (serif) | 300, 400, 600 |
| Cuerpo / UI | **Inter** (sans-serif) | 400, 500 |
| Labels / caps | **Inter** | 600 (uppercase, letter-spacing) |

Ambas fuentes se sirven desde `/public/fonts/` con `next/font/local` (zero layout shift, sin petición externa).
