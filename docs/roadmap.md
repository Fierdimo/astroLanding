# Roadmap & Plan de Sprints — Swadeshi Hotels

**Inicio del proyecto:** Marzo 2026  
**Metodología:** Sprints de 1 semana  
**Estimación de entrega MVP:** 6 sprints (~6 semanas)

---

## Resumen de fases

| Fase | Sprints | Objetivo | Estado |
|---|---|---|---|
| **0 — Fundación** | S0 | Setup del proyecto, CI/CD, entorno | ⬜ Por iniciar |
| **1 — Core** | S1–S2 | Layout global, i18n, Home, SearchWidget | ⬜ Por iniciar |
| **2 — Hoteles** | S3 | Sanity, páginas de hoteles, galería | ⬜ Por iniciar |
| **3 — Ofertas & Wellness** | S4 | API proxy BookingExpert, Offers, Wellness | ⬜ Por iniciar |
| **4 — Contenido & Animaciones** | S5 | Eventos, Careers, animaciones GSAP/Framer | ⬜ Por iniciar |
| **5 — QA & Launch** | S6 | SEO audit, performance, accesibilidad, deploy | ⬜ Por iniciar |

---

## Sprint 0 — Fundación del proyecto

**Duración:** 2–3 días  
**Objetivo:** Proyecto inicializado, herramientas configuradas, CI/CD activo.

### Tareas

- [ ] `pnpm create astro@latest swadeshi -- --template minimal --typescript strict`
- [ ] Instalar integraciones Astro:
  ```
  pnpm astro add react tailwind
  pnpm astro add @astrojs/image
  pnpm astro add sitemap
  ```
- [ ] Instalar dependencias core:
  ```
  pnpm add framer-motion gsap @gsap/react
  pnpm add @sanity/client
  pnpm add fast-xml-parser
  pnpm add clsx tailwind-merge
  ```
- [ ] Configurar Tailwind v4 con tokens de color y tipografía de Swadeshi
- [ ] Configurar fuentes self-hosted (Cormorant Garamond + Inter) en `public/fonts/` con `@font-face`
- [ ] Configurar `astro.config.ts` con i18n nativo (`locales`, `defaultLocale`, `prefixDefaultLocale: true`)
- [ ] Crear `src/i18n/config.ts` con `LOCALES`, `DEFAULT_LOCALE`, `PATHNAMES`
- [ ] Estructurar carpetas según `architecture.md`
- [ ] Configurar `tsconfig.json` con path aliases (`@/components`, `@/lib`, etc.)
- [ ] Crear `.env.example` y `.env` con variables vacías
- [ ] Inicializar repositorio Git con `.gitignore` adecuado
- [ ] Conectar a Vercel / Netlify → preview deployments automáticos por branch
- [ ] Crear proyecto en Sanity, configurar dataset `production`

### Criterios de aceptación
- `pnpm dev` corre sin errores
- Preview deployment funcional
- Estructura de carpetas coincide con `architecture.md`
- Rutas `/it`, `/en`, `/de`, `/fr` accesibles (aunque sin contenido aún)

---

## Sprint 1 — Layout global & i18n

**Duración:** 5 días  
**Objetivo:** Navegación funcional en 4 idiomas, layout responsive con header/footer.

### Tareas

- [ ] Implementar `src/middleware.ts` (redirect `/` → `/it`, hreflang headers)
- [ ] Crear `messages/it.json`, `messages/en.json`, `messages/de.json`, `messages/fr.json` con todas las claves
- [ ] Crear `src/i18n/utils.ts` con `useTranslations(locale)` y helper `t(key)`
- [ ] Construir `src/layouts/BaseLayout.astro`:
  - `<head>` con fuentes, meta, OG, hreflang alternates, canonical
  - Slots para header y footer
- [ ] Construir `<Header.astro>` (markup estático):
  - Logo + nav desktop
  - Datos de navegación tipados desde `PATHNAMES`
- [ ] Construir `<MobileNav.tsx>` (isla React, `client:load`):
  - Drawer animado con Framer Motion
  - `<LanguageSwitcher />` integrado
- [ ] Construir `<Footer.astro>` con todas las secciones
- [ ] Implementar `<FloatingWhatsApp.astro>` (link estático, sin JS)
- [ ] Implementar `<LoadingScreen.tsx>` (isla React con GSAP, `client:only="react"`)
- [ ] Crear utilidades: `cn.ts`, `dates.ts`, componente `<SectionTitle />` (`.astro`)
- [ ] Crear `src/pages/sitemap.xml.ts` con URLs localizadas y hreflang
- [ ] Crear `src/pages/robots.txt.ts`
- [ ] Crear páginas vacías en `pages/[locale]/` para todos los locales

### Criterios de aceptación
- Rutas `/it`, `/en`, `/de`, `/fr` accesibles
- Header responsive en mobile/tablet/desktop
- `<link rel="alternate" hreflang>` presentes en el `<head>` de todas las páginas
- Sitemap devuelve XML válido en `/sitemap.xml`
- Lighthouse Accessibility ≥ 90
- **Cero JS** en footer y header (solo markup HTML)

---

## Sprint 2 — Home & SearchWidget

**Duración:** 5 días  
**Objetivo:** Homepage completa con hero, SearchWidget funcional y secciones de marca.

### Tareas

- [ ] Implementar `buildBookingUrl.ts` (función pura, con tests unitarios)
- [ ] Implementar `useSearchWidget.ts` con validaciones
- [ ] Construir `<SearchWidget />` en variante `hero`:
  - Date picker (checkin/checkout)
  - Selector de adultos
  - Botón de búsqueda → abre BookingExpert en nueva pestaña
  - Responsive: stack vertical en mobile, horizontal en desktop
- [ ] Construir `<HeroSlider />`:
  - 7 slides con imágenes de hoteles (placeholders inicialmente)
  - Crossfade con GSAP
  - Parallax en imagen de fondo (ScrollTrigger)
  - Paginación numérica `n/total`
  - `<SearchWidget variant="hero" />` anclado en la parte inferior
- [ ] Construir `<BrandStatement />`:
  - Texto "BENVENUTO NEL MONDO SWADESHI"
  - Tagline con animación de entrada línea por línea
- [ ] Construir `<RoomsCarousel />`:
  - Scroll horizontal infinito (CSS marquee + pausa en hover)
  - Cards de habitaciones con imagen, hotel y tipo
- [ ] Implementar sección de ofertas destacadas en home (usa datos mock inicialmente)
- [ ] Construir `<PressCard />` con artículo de La Stampa
- [ ] Añadir sección Instagram (embed placeholder)
- [ ] Asegurar que todas las secciones son animadas con scroll-reveal (Framer Motion)

### Criterios de aceptación
- El SearchWidget construye correctamente la URL de BookingExpert con fechas y adultos
- La URL generada abre BookingExpert con los parámetros correctos
- Hero visible y funcional en mobile (375px), tablet (768px), desktop (1440px)
- Lighthouse Performance ≥ 85 en mobile

---

## Sprint 3 — Sanity & Páginas de Hoteles

**Duración:** 5 días  
**Objetivo:** CMS funcional, 9 hoteles en Sanity, páginas de hotel individuales.

### Tareas

- [ ] Definir schemas Sanity: `hotel`, `siteSettings`, `offer` (enriquecimiento)
- [ ] Configurar `sanity.config.ts` con `internationalizedArray` para campos multilingüe
- [ ] Implementar `src/lib/sanity/client.ts` con ISR
- [ ] Escribir GROQ queries en `src/lib/sanity/queries.ts`
- [ ] Cargar los 9 hoteles en Sanity con imágenes y contenido base:
  - Green Park Hotel (Sassari, Sardinia)
  - Hotel Palazzo Caveja (Rimini)
  - Hotel Perla
  - La Rondinaia in Eurocongressi (Verona)
  - Palace Pontedilegno Resort (Brescia)
  - Parc Hotel Posta (Bolzano)
  - Porto Laconia (Sardinia)
  - Sport Hotel Astoria
  - Sporting Hotel Tanca Manna (Sassari)
- [ ] Construir `<HotelCard />` con hover animation
- [ ] Construir `/hotels` — grid de 9 hoteles con filtros por región (Sardegna, Dolomiti, Adriatico, Laghi)
- [ ] Construir `/hotels/[slug]`:
  - `<HotelHero />` con slider de imágenes
  - `<SearchWidget variant="inline" layoutId={hotel.layoutId} />`
  - Sección de habitaciones con tipos y fotos
  - Sección de actividades
  - `<HotelGallery />` con lightbox
  - Relaksasi SPA section (si `hasRelaksasiSpa`)
  - Mapa de ubicación (estático con Mapbox Static Image API)
- [ ] Configurar webhook Sanity → Vercel para ISR

### Criterios de aceptación
- 9 páginas de hotel generadas estáticamente en build
- `generateStaticParams` genera rutas en los 4 locales
- SearchWidget en cada página de hotel usa el `layoutId` correcto
- Imágenes optimizadas via `next/image` + Sanity CDN

---

## Sprint 4 — Ofertas en Tiempo Real & Wellness

**Duración:** 5 días  
**Objetivo:** Endpoint de ofertas funcional, página de ofertas con fetch client-side, página de Wellness.

### Tareas

- [ ] Implementar `src/lib/bookingexpert/client.ts`:
  - POST XML a `api.bookingexpert.it/ota/requests/read`
  - Parsing con `fast-xml-parser`
  - Normalización a `Offer[]`
  - Manejo de errores y fallback graceful
- [ ] Implementar `src/pages/api/offers.json.ts` (Astro SSR endpoint):
  - Fetch desde BookingExpert OTA (credenciales en variables de entorno, server-side)
  - Enriquecimiento con datos editoriales de Sanity
  - Response JSON con header `Cache-Control: max-age=3600`
- [ ] Construir `<OfferCard.astro>` y `<OffersGrid.astro>`
- [ ] Construir `pages/[locale]/offerte.astro` (o slug localizado por locale):
  - Skeleton de carga mientras el browser hace `fetch('/api/offers.json')`
  - Renderiza `<OffersGrid />` al recibir datos
- [ ] Añadir sección de ofertas destacadas en Home (mismo fetch client-side, solo top 3)
- [ ] Construir `pages/[locale]/wellness.astro`:
  - `<SpaHero.astro>` con imagen de fondo
  - Filosofía Relaksasi (texto con scroll-reveal via GSAP)
  - `<SpaFeatures.astro>` con iconos (6 características)
  - Grid de las 6 ubicaciones con SPA
- [ ] **Fallback sin credenciales BE:** si `BE_API_USERNAME` está vacío, el endpoint devuelve las ofertas editoriales de Sanity

### Criterios de aceptación
- `/api/offers.json` devuelve JSON válido con al menos 1 oferta (o array vacío sin error)
- Si la API de BE no responde, se muestra estado vacío sin romper la página
- Página de Wellness renderizada como HTML estático (cero JS en el markup base)
- Lighthouse Performance ≥ 95 en páginas estáticas

---

## Sprint 5 — Eventos, Careers & Animaciones

**Duración:** 5 días  
**Objetivo:** Páginas secundarias completas, animaciones finales implementadas.

### Tareas

- [ ] Construir `/events`:
  - Hero con sala de congresos
  - Grid de las 10 salas (nombradas por constelaciones: Altair, Andromeda, etc.)
  - Tabla de capacidades y equipamiento
  - CTA de contacto para reserva de evento
- [ ] Construir `/careers`:
  - Intro con filosofía Swadeshi
  - 6 cards de departamentos con botón "Candidati" → `mailto:info@swadeshi.it?subject=...`
- [ ] Implementar `<InstagramFeed />` con datos reales (Meta Graph API o Curator.io)
- [ ] Implementar newsletter form en footer con conexión a Brevo API
- [ ] Implementar todas las animaciones pendientes:
  - GSAP: hero parallax, loading screen, scroll-driven sections (pinned)
  - Framer Motion: page transitions, card hover, stagger reveals
  - CSS: `RoomsCarousel` marquee infinito
- [ ] Añadir Google Analytics 4 via `@next/third-parties`
- [ ] Añadir Vercel Analytics

### Criterios de aceptación
- Todas las 7 rutas principales funcionan en los 4 locales
- Animaciones sin janks (no hay layout shifts, 60fps)
- GA4 registrando eventos de página en preview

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
- [ ] Añadir `structured data` (JSON-LD Schema.org `LodgingBusiness`) en páginas de hotel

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
