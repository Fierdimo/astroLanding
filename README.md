# Swadeshi Hotels — Website

Sitio web institucional del grupo hotelero **Swadeshi Club Hotels**, una colección de 9 propiedades de lujo distribuidas en Italia: Cerdeña, Dolomitas, Adriático y Lagos.

Construido con **Astro 5**, **React 19**, **Tailwind CSS v4**, **GSAP** y **Framer Motion**. Desplegado en Vercel con arquitectura híbrida (SSG + funciones serverless).

---

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Framework | [Astro 5](https://astro.build) — SSG híbrido, i18n nativo |
| Componentes interactivos | React 19 (islas) |
| Estilos | Tailwind CSS v4 con design tokens de marca |
| Animaciones | GSAP 3 + ScrollTrigger, Framer Motion 12, Lenis |
| Reservas | BookingExpert OTA XML API |
| Newsletter / Contacto | Brevo (Sendinblue) API |
| Mapas | Leaflet |
| Analytics | Google Analytics 4 + Vercel Analytics |
| Deploy | Vercel (adapter `@astrojs/vercel`) |

---

## Locales soportados

El sitio está completamente internacionalizado en 5 idiomas con slugs de URL localizados:

| Locale | Prefijo | Ej. hoteles |
|---|---|---|
| 🇮🇹 Italiano | `/it` | `/it/hotels` |
| 🇬🇧 English | `/en` | `/en/hotels` |
| 🇩🇪 Deutsch | `/de` | `/de/hotels` |
| 🇫🇷 Français | `/fr` | `/fr/hotels` |
| 🇪🇸 Español | `/es` | `/es/hoteles` |

---

## Estructura del proyecto

```text
├── messages/              # Traducciones JSON por locale (it/en/de/fr/es)
├── public/
│   ├── brand/             # Logos y assets de marca
│   ├── hero/              # Imágenes del hero slider
│   └── hotels/            # Galerías de los 9 hoteles
├── src/
│   ├── components/
│   │   ├── animations/    # HeroCanvas, ScrollReveal, SmoothScroll
│   │   ├── home/          # HeroSection, BrandStatement, RoomsCarousel, etc.
│   │   ├── hotels/        # HotelCard, HotelHero, HotelGallery, HotelMap
│   │   ├── layout/        # Header, Footer, MobileNav, CookieBanner, etc.
│   │   ├── offers/        # OffersIsland
│   │   ├── search/        # SearchWidget, useSearchWidget
│   │   └── seo/           # HotelJsonLd, WebSiteJsonLd
│   ├── data/
│   │   ├── hotels.ts      # Catálogo estático de los 9 hoteles
│   │   └── mockOffers.ts  # Ofertas de ejemplo (fallback sin credenciales BE)
│   ├── i18n/
│   │   ├── config.ts      # LOCALES, PATHNAMES, helpers de URL
│   │   └── utils.ts       # loadMessages, getLocaleFromUrl
│   ├── layouts/
│   │   └── BaseLayout.astro  # <head> global: meta, OG, hreflang, GA4, Analytics
│   ├── lib/
│   │   ├── bookingexpert/ # buildBookingUrl, cliente XML API, tipos
│   │   ├── instagram/     # Cliente Meta Graph API
│   │   └── utils/         # cn, dates
│   ├── pages/
│   │   ├── api/           # /api/offers.json, /api/newsletter, /api/contact (SSR)
│   │   ├── [locale]/      # Home, secciones y páginas individuales de hotel
│   │   ├── sitemap.xml.ts # Sitemap dinámico con hreflang
│   │   └── robots.txt.ts
│   ├── middleware.ts       # Redirect / → /it, detección de locale
│   ├── styles/
│   │   └── global.css     # Tailwind v4 @theme + keyframes + base styles
│   └── types/             # Hotel, Offer
├── docs/                  # Arquitectura, componentes, i18n, roadmap
├── astro.config.ts
└── vercel.json            # Cabeceras de seguridad, redirect www
```

---

## Comandos

```bash
# Instalar dependencias
pnpm install

# Servidor de desarrollo en localhost:4321
pnpm dev

# Build de producción (genera .vercel/output/)
pnpm build

# Preview del build en local
pnpm preview
```

---

## Variables de entorno

Copia `.env.example` a `.env` y rellena los valores:

```bash
cp .env.example .env
```

| Variable | Descripción | Obligatoria |
|---|---|---|
| `PUBLIC_SITE_URL` | URL canónica del sitio | ✅ |
| `BE_API_USERNAME` | Usuario BookingExpert OTA | Opcional |
| `BE_API_PASSWORD` | Contraseña BookingExpert OTA | Opcional |
| `PUBLIC_BE_GROUP_LAYOUT_ID` | Layout ID del grupo (default: `13833`) | ✅ |
| `BREVO_API_KEY` | API key de Brevo para newsletter y contacto | Opcional |
| `BREVO_LIST_ID` | ID de la lista de contactos en Brevo | Opcional |
| `INSTAGRAM_ACCESS_TOKEN` | Token de larga duración Meta Graph API | Opcional |
| `PUBLIC_GA4_ID` | Measurement ID de Google Analytics 4 | Opcional |
| `PUBLIC_WHATSAPP_NUMBER` | Número de WhatsApp (formato internacional sin `+`) | ✅ |
| `CONTACT_EMAIL` | Email destino del formulario de contacto | ✅ |

> Sin las variables opcionales el sitio arranca igual: las ofertas usan datos mock, el newsletter muestra error graceful, Instagram muestra placeholder.

---

## Documentación

| Documento | Descripción |
|---|---|
| [docs/architecture.md](docs/architecture.md) | Stack, estructura de carpetas, decisiones técnicas |
| [docs/components.md](docs/components.md) | Inventario completo de componentes |
| [docs/i18n-content.md](docs/i18n-content.md) | Sistema de i18n, estructura de mensajes |
| [docs/integrations.md](docs/integrations.md) | BookingExpert, Brevo, Instagram, Vercel |
| [docs/roadmap.md](docs/roadmap.md) | Plan de sprints y estado actual |
