# Roadmap & Plan de Sprints — Swadeshi Hotels

**Inicio del proyecto:** Marzo 2026  
**Metodología:** Sprints de 1 semana  
**Estimación de entrega MVP:** 6 sprints (~6 semanas)

---

## Resumen de fases

| Fase | Sprints | Objetivo | Estado |
|---|---|---|---|
| **0 — Fundación** | S0 | Setup del proyecto, CI/CD, entorno | ✅ Completado |
| **1 — Core** | S1–S2 | Layout global, i18n, Home, SearchWidget | ✅ Completado |
| **2 — Hoteles** | S3 | Páginas de hoteles, galería (datos estáticos) | 🔄 Parcial — Sanity pendiente |
| **3 — Ofertas & Wellness** | S4 | API proxy BookingExpert, Offers, Wellness | ✅ Completado |
| **4 — Contenido & Animaciones** | S5 | Eventos, Careers, animaciones GSAP/Framer | ✅ Completado |
| **5 — QA & Launch** | S6 | SEO audit, performance, accesibilidad, deploy | ⬜ Por iniciar |

---

## Sprint 0 — Fundación del proyecto

**Duración:** 2–3 días  
**Objetivo:** Proyecto inicializado, herramientas configuradas, CI/CD activo.

### Tareas

- [x] `pnpm create astro@latest swadeshi -- --template minimal --typescript strict`
- [x] Instalar integraciones Astro:
  ```
  pnpm astro add react tailwind
  pnpm astro add @astrojs/image
  pnpm astro add sitemap
  ```
  > ⚠️ `@tailwindcss/vite` usado en lugar de `@astrojs/tailwind` (Tailwind v4). Sitemap implementado como ruta personalizada `sitemap.xml.ts`.
- [x] Instalar dependencias core:
  ```
  pnpm add framer-motion gsap @gsap/react
  pnpm add @sanity/client
  pnpm add fast-xml-parser
  pnpm add clsx tailwind-merge
  ```
- [x] Configurar Tailwind v4 con tokens de color y tipografía de Swadeshi
- [ ] Configurar fuentes self-hosted (Cormorant Garamond + Inter) en `public/fonts/` con `@font-face`
  > ⚠️ Actualmente se cargan desde Google Fonts CDN. Pendiente migrar a `public/fonts/` para cero peticiones externas.
- [x] Configurar `astro.config.ts` con i18n nativo (`locales`, `defaultLocale`, `prefixDefaultLocale: true`)
- [x] Crear `src/i18n/config.ts` con `LOCALES`, `DEFAULT_LOCALE`, `PATHNAMES`
- [x] Estructurar carpetas según `architecture.md`
- [x] Configurar `tsconfig.json` con path aliases (`@/components`, `@/lib`, etc.)
- [x] Crear `.env.example` y `.env` con variables vacías
- [x] Inicializar repositorio Git con `.gitignore` adecuado
- [x] Conectar a Vercel → adapter `@astrojs/vercel` configurado en `astro.config.ts`
- [ ] Crear proyecto en Sanity, configurar dataset `production`
  > ⚠️ Pendiente. Los datos de hoteles se sirven actualmente desde `src/data/hotels.ts` (estático).

### Criterios de aceptación
- [x] `pnpm dev` corre sin errores
- [ ] Preview deployment funcional
- [x] Estructura de carpetas coincide con `architecture.md`
- [x] Rutas `/it`, `/en`, `/de`, `/fr` accesibles (aunque sin contenido aún)

---

## Sprint 1 — Layout global & i18n

**Duración:** 5 días  
**Objetivo:** Navegación funcional en 4 idiomas, layout responsive con header/footer.

### Tareas

- [x] Implementar `src/middleware.ts` (redirect `/` → `/it`, hreflang headers)
- [x] Crear `messages/it.json`, `messages/en.json`, `messages/de.json`, `messages/fr.json` con todas las claves
  > ✅ También añadido `messages/es.json` (5º locale).
- [x] Crear `src/i18n/utils.ts` con `useTranslations(locale)` y helper `t(key)`
- [x] Construir `src/layouts/BaseLayout.astro`:
  - `<head>` con fuentes, meta, OG, hreflang alternates, canonical
  - Slots para header y footer
- [x] Construir `<Header.astro>` (markup estático):
  - Logo + nav desktop
  - Datos de navegación tipados desde `PATHNAMES`
- [x] Construir `<MobileNav.tsx>` (isla React, `client:load`):
  - Drawer animado con Framer Motion
  - `<LanguageSwitcher />` integrado
- [x] Construir `<Footer.astro>` con todas las secciones
- [x] Implementar `<FloatingWhatsApp.astro>` (link estático, sin JS)
- [x] Implementar `<LoadingScreen.tsx>` (isla React con GSAP, `client:only="react"`)
- [x] Crear utilidades: `cn.ts`, `dates.ts`, componente `<SectionTitle />` (`.astro`)
- [x] Crear `src/pages/sitemap.xml.ts` con URLs localizadas y hreflang
- [x] Crear `src/pages/robots.txt.ts`
- [x] Crear páginas vacías en `pages/[locale]/` para todos los locales

### Criterios de aceptación
- [x] Rutas `/it`, `/en`, `/de`, `/fr` accesibles
- [x] Header responsive en mobile/tablet/desktop
- [x] `<link rel="alternate" hreflang>` presentes en el `<head>` de todas las páginas
- [x] Sitemap devuelve XML válido en `/sitemap.xml`
- [ ] Lighthouse Accessibility ≥ 90
- [x] **Cero JS** en footer y header (solo markup HTML)

---

## Sprint 2 — Home & SearchWidget

**Duración:** 5 días  
**Objetivo:** Homepage completa con hero, SearchWidget funcional y secciones de marca.

### Tareas

- [x] Implementar `buildBookingUrl.ts` (función pura, con tests unitarios)
- [x] Implementar `useSearchWidget.ts` con validaciones
- [x] Construir `<SearchWidget />` en variante `hero`:
  - Date picker (checkin/checkout)
  - Selector de adultos
  - Botón de búsqueda → abre BookingExpert en nueva pestaña
  - Responsive: stack vertical en mobile, horizontal en desktop
- [x] Construir `<HeroSlider />`:
  - 7 slides con imágenes de hoteles (placeholders inicialmente)
  - Crossfade con GSAP
  - Parallax en imagen de fondo (ScrollTrigger)
  - Paginación numérica `n/total`
  - `<SearchWidget variant="hero" />` anclado en la parte inferior
- [x] Construir `<BrandStatement />`:
  - Texto "BENVENUTO NEL MONDO SWADESHI"
  - Tagline con animación de entrada línea por línea
- [x] Construir `<RoomsCarousel />`:
  - Scroll horizontal infinito (CSS marquee + pausa en hover)
  - Cards de habitaciones con imagen, hotel y tipo
- [x] Implementar sección de ofertas destacadas en home (usa datos mock inicialmente)
- [ ] Construir `<PressCard />` con artículo de La Stampa
- [x] Añadir sección Instagram (embed placeholder)
- [x] Asegurar que todas las secciones son animadas con scroll-reveal (Framer Motion)

### Criterios de aceptación
- [x] El SearchWidget construye correctamente la URL de BookingExpert con fechas y adultos
- [x] La URL generada abre BookingExpert con los parámetros correctos
- [x] Hero visible y funcional en mobile (375px), tablet (768px), desktop (1440px)
- [ ] Lighthouse Performance ≥ 85 en mobile

---

## Sprint 3 — Páginas de Hoteles

**Duración:** 5 días  
**Objetivo:** ~~CMS funcional, 9 hoteles en Sanity,~~ páginas de hotel individuales completas.

> ⚠️ **Decisión de arquitectura:** Sanity se pospone para Fase 2. Los datos de los 9 hoteles se gestionan actualmente en `src/data/hotels.ts` (TypeScript estático). La integración con Sanity se añade al backlog.

### Tareas

- [ ] Definir schemas Sanity: `hotel`, `siteSettings`, `offer` (enriquecimiento)
- [ ] Configurar `sanity.config.ts` con `internationalizedArray` para campos multilingüe
- [ ] Implementar `src/lib/sanity/client.ts` con ISR
- [ ] Escribir GROQ queries en `src/lib/sanity/queries.ts`
- [x] Cargar los 9 hoteles con imágenes y contenido base (en `src/data/hotels.ts`):
  - Green Park Hotel (Porto Cervo, Sardinia)
  - Hotel Palazzo Caveja (Rimini)
  - Hotel Perla
  - La Rondinaia in Eurocongressi (Verona)
  - Palace Pontedilegno Resort (Brescia)
  - Parc Hotel Posta (Bolzano)
  - Porto Laconia (Sardinia)
  - Sport Hotel Astoria
  - Sporting Hotel Tanca Manna (Sassari)
- [x] Construir `<HotelCard />` con hover animation
- [x] Construir `/hotels` — grid de 9 hoteles con filtros por región (Sardegna, Dolomiti, Adriatico, Laghi)
- [x] Construir `/hotels/[slug]`:
  - `<HotelHero />` con slider de imágenes
  - `<SearchWidget variant="inline" layoutId={hotel.layoutId} />`
  - Sección de habitaciones con tipos y fotos
  - Sección de actividades
  - `<HotelGallery />` con lightbox
  - Relaksasi SPA section (si `hasRelaksasiSpa`)
  - Mapa de ubicación (Leaflet interactivo)
- [ ] Configurar webhook Sanity → Vercel para ISR

### Criterios de aceptación
- [x] 9 páginas de hotel generadas estáticamente en build
- [x] `getStaticPaths` genera rutas en los 5 locales (5 × 9 = 45 páginas)
- [x] SearchWidget en cada página de hotel usa el `layoutId` correcto
- [ ] Imágenes optimizadas via Sanity CDN (pendiente integración Sanity)

---

## Sprint 4 — Ofertas en Tiempo Real & Wellness

**Duración:** 5 días  
**Objetivo:** Endpoint de ofertas funcional, página de ofertas con fetch client-side, página de Wellness.

### Tareas

- [x] Implementar `src/lib/bookingexpert/client.ts`:
  - POST XML a `api.bookingexpert.it/ota/requests/read`
  - Parsing con `fast-xml-parser`
  - Normalización a `Offer[]`
  - Manejo de errores y fallback graceful
- [x] Implementar `src/pages/api/offers.json.ts` (Astro SSR endpoint):
  - Fetch desde BookingExpert OTA (credenciales en variables de entorno, server-side)
  - Enriquecimiento con datos editoriales de Sanity
  - Response JSON con header `Cache-Control: max-age=3600`
- [x] Construir `<OfferCard.astro>` y `<OffersGrid.astro>`
- [x] Construir `pages/[locale]/offerte.astro` (slug localizado por locale via `[section].astro`):
  - Skeleton de carga mientras el browser hace `fetch('/api/offers.json')`
  - Renderiza `<OffersGrid />` al recibir datos (via `<OffersIsland />`)
- [x] Añadir sección de ofertas destacadas en Home (datos mock, solo top 3)
- [x] Construir `pages/[locale]/wellness.astro` (via `[section].astro`):
  - Hero con imagen de fondo
  - Filosofía Relaksasi con scroll-reveal
  - Grid de las ubicaciones con SPA
- [x] **Fallback sin credenciales BE:** si `BE_API_USERNAME` está vacío, el endpoint devuelve `mockOffers`

### Criterios de aceptación
- [x] `/api/offers.json` devuelve JSON válido con al menos 1 oferta (o array vacío sin error)
- [x] Si la API de BE no responde, se muestra estado vacío sin romper la página
- [x] Página de Wellness renderizada como HTML estático (cero JS en el markup base)
- [ ] Lighthouse Performance ≥ 95 en páginas estáticas

---

## Sprint 5 — Eventos, Careers & Animaciones

**Duración:** 5 días  
**Objetivo:** Páginas secundarias completas, animaciones finales implementadas.

### Tareas

- [x] Construir `/events` (via `[section].astro`):
  - Hero con sala de congresos
  - Grid de las 10 salas (nombradas por constelaciones: Altair, Andromeda, etc.)
  - Tabla de capacidades y equipamiento
  - CTA de contacto para reserva de evento
- [x] Construir `/careers` (via `[section].astro`):
  - Intro con filosofía Swadeshi
  - 6 cards de departamentos con botón "Candidati" → `mailto:info@swadeshi.it?subject=...`
- [x] Implementar `<InstagramFeed />` con cliente Meta Graph API (`src/lib/instagram/client.ts`)
  > ⚠️ Requiere `INSTAGRAM_ACCESS_TOKEN` en env vars para datos reales.
- [x] Implementar newsletter form en footer con conexión a Brevo API (`POST /api/newsletter`)
- [x] Implementar todas las animaciones pendientes:
  - GSAP: hero parallax (`HeroCanvas.astro`), loading screen, scroll-driven sections (`SmoothScroll.astro`, `ScrollReveal.astro`)
  - Framer Motion: page transitions (Astro `ClientRouter`), card hover, stagger reveals
  - CSS: `RoomsCarousel` marquee infinito (`@keyframes marquee-left`)
- [x] Añadir Google Analytics 4 (inyectado directamente en `BaseLayout.astro` con gestión de consentimiento GDPR)
  > ⚠️ Requiere `PUBLIC_GA4_ID` en env vars. Alternativa sin `@next/third-parties` (paquete Next.js, no compatible con Astro).
- [x] Añadir Vercel Analytics (script `/_vercel/insights/script.js` en `BaseLayout.astro`)

### Criterios de aceptación
- [x] Todas las 7 rutas principales funcionan en los 5 locales
- [x] Animaciones sin janks (no hay layout shifts, 60fps)
- [ ] GA4 registrando eventos de página en preview (requiere `PUBLIC_GA4_ID`)

---

## Sprint 6 — QA, Performance & Launch

**Duración:** 5 días  
**Objetivo:** Sitio listo para producción.

### Tareas

#### Performance
- [ ] Lighthouse CI en todas las páginas principales — objetivo: **Performance ≥ 90, SEO = 100, A11y ≥ 90**
- [ ] Auditar bundle size (`@next/bundle-analyzer`)
- [ ] Verificar LCP < 2.5s en mobile (hero slider es el candidato LCP)
- [ ] Lazy load de GSAP y Framer Motion (solo se cargan client-side)
- [ ] `preload` de fuentes críticas

#### SEO
- [ ] Verificar hreflang en todas las páginas via [hreflang.org validator](https://validator.w3.org/)
- [ ] Verificar sitemap en Google Search Console
- [ ] Open Graph tags en todas las páginas (preview en [opengraph.xyz](https://www.opengraph.xyz/))
- [x] Añadir `structured data` (JSON-LD Schema.org `LodgingBusiness`) en páginas de hotel (`HotelJsonLd.astro`, `WebSiteJsonLd.astro`)

#### Accesibilidad
- [ ] Todos los `<img>` con `alt` descriptivo
- [ ] Contraste de colores AA mínimo (WCAG 2.1)
- [ ] Focus visible en todos los elementos interactivos
- [ ] ARIA labels en botones sin texto (icons)
- [ ] Skip-to-content link

#### QA
- [ ] Pruebas en Chrome, Firefox, Safari, Edge
- [ ] Pruebas en iPhone (iOS Safari), Android (Chrome)
- [ ] Verificar SearchWidget con fechas reales → BookingExpert abre correctamente
- [ ] Verificar WhatsApp button en mobile
- [ ] Verificar newsletter form (suscripción real en Brevo)
- [ ] Revisión de textos en IT/EN/DE/FR por hablante nativo

#### Deploy
- [ ] Variables de entorno en Vercel (production environment)
- [ ] Dominio personalizado configurado en Vercel
- [ ] HTTPS forzado
- [ ] Redirect `www` ↔ no-`www` configurado
- [ ] Redirect de `/` → `/it` (locale por defecto) sin loop

### Criterios de aceptación
- Lighthouse Performance ≥ 90 en mobile
- Lighthouse SEO = 100
- Core Web Vitals: LCP < 2.5s, CLS < 0.1, FID < 100ms
- Sin errores 404 en producción
- SearchWidget funcional en todos los hoteles

---

## Backlog / Fase 2 (post-lanzamiento)

| Feature | Prioridad | Esfuerzo |
|---|---|---|
| Mapa interactivo de los 9 hoteles (Mapbox GL) | Alta | M |
| Sección de Student Housing (nueva vertical) | Alta | M |
| Locales adicionales: NL, RU | Media | S |
| Reviews/valoraciones en páginas de hotel | Media | M |
| Blog / Noticias (schema Sanity `post`) | Baja | M |
| Comparador de habitaciones | Baja | L |
| Booking inline sin redirección (iFrame `winding=1`) | Baja | L |

---

## Métricas de éxito post-lanzamiento

| Métrica | Objetivo | Medición |
|---|---|---|
| Tiempo medio en página | ≥ 3 min | GA4 |
| Tasa de rebote | ≤ 50% | GA4 |
| Click-rate en "Prenota ora" | ≥ 15% visitas | GA4 Events |
| Core Web Vitals (LCP) | < 2.5s | Vercel Analytics |
| Posición media en Google (hotel keywords IT) | ≤ 10 | Google Search Console |
| Suscriptores newsletter mes 1 | ≥ 100 | Brevo |
