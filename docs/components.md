# Inventario de Componentes — Swadeshi Hotels

Todos los componentes son **Server Components** por defecto. Los que requieren interactividad del cliente se marcan con `"use client"` y se documentan explícitamente.

---

## Layout

### `<Header />`
**Tipo:** `"use client"` (menú móvil interactivo)  
**Ubicación:** `src/components/layout/Header.tsx`

| Prop | Tipo | Descripción |
|---|---|---|
| — | — | Obtiene el locale activo de `useLocale()` |

**Comportamiento:**
- Sticky en scroll, con transición de fondo transparente → sólido al hacer scroll
- Hamburger menu en mobile (`sm`) → `<MobileNav />`
- Logo centrado en mobile, izquierda en desktop
- Links de navegación: Inicio · Destinazioni · Wellness · Events · Offers · Careers
- Selector de idioma (IT / EN / DE / FR) en la esquina derecha
- Animación de entrada: fade-in desde arriba (Framer Motion)

---

### `<MobileNav />`
**Tipo:** `"use client"`  
**Ubicación:** `src/components/layout/MobileNav.tsx`

| Prop | Tipo | Descripción |
|---|---|---|
| `isOpen` | `boolean` | Controla visibilidad |
| `onClose` | `() => void` | Callback al cerrar |

**Comportamiento:** Panel lateral (drawer) con animación slide-in desde la derecha. Cierra con swipe o click fuera.

---

### `<Footer />`
**Tipo:** Server Component  
**Ubicación:** `src/components/layout/Footer.tsx`

Secciones:
- Logo + tagline
- Columnas de links rápidos (Hoteles, Wellness, Eventos, Legal)
- Bloque de contacto (email, teléfono, WhatsApp)
- Newsletter signup (`<NewsletterForm />` — `"use client"`)
- Iconos de redes sociales
- Nota del Fondo Regional Campania
- Copyright

---

### `<FloatingWhatsApp />`
**Tipo:** `"use client"`  
**Ubicación:** `src/components/layout/FloatingWhatsApp.tsx`

| Prop | Tipo | Default | Descripción |
|---|---|---|---|
| `phone` | `string` | `'+393929967671'` | Número de WhatsApp |
| `message` | `string` | locale-based | Mensaje pre-rellenado |

**Comportamiento:** Botón circular fijo en `bottom-6 right-6`. Visible siempre en mobile, aparece tras 3s en desktop. Abre `wa.me` en nueva pestaña.

---

### `<LoadingScreen />`
**Tipo:** `"use client"`  
**Ubicación:** `src/components/layout/LoadingScreen.tsx`

Barra de progreso 0→100% animada con GSAP. Se monta en el root layout y se desmonta al completar la hidratación. Fondo `brand-deep` con logo centrado.

---

## Home

### `<HeroSlider />`
**Tipo:** `"use client"` (carousel interactivo)  
**Ubicación:** `src/components/home/HeroSlider.tsx`

| Prop | Tipo | Descripción |
|---|---|---|
| `slides` | `HeroSlide[]` | Array de imágenes, título, subtítulo y CTA por slide |
| `autoplayInterval` | `number` | Default: `5000` ms |

```typescript
type HeroSlide = {
  image: string;          // URL next/image
  imageAlt: string;
  hotelName: string;
  tagline: string;
  ctaPrimary: { label: string; href: string };    // → SearchWidget
  ctaSecondary?: { label: string; href: string }; // → Página del hotel
};
```

**Comportamiento:** Full-viewport (100svh). Transición de slides con fade crossfade (GSAP). Paginación numérica `n/total`. Parallax sutil en imagen de fondo (GSAP ScrollTrigger). `<SearchWidget />` anclado en la parte inferior del hero.

---

### `<BrandStatement />`
**Tipo:** Server Component  
**Ubicación:** `src/components/home/BrandStatement.tsx`

| Prop | Tipo | Descripción |
|---|---|---|
| `title` | `string` | "BENVENUTO NEL MONDO SWADESHI" |
| `tagline` | `string` | "L'Anima del Territorio..." |
| `body` | `string` | Párrafo editorial |

Animación de entrada: texto aparece línea por línea al hacer scroll (Framer Motion stagger).

---

### `<RoomsCarousel />`
**Tipo:** `"use client"`  
**Ubicación:** `src/components/home/RoomsCarousel.tsx`

| Prop | Tipo | Descripción |
|---|---|---|
| `rooms` | `RoomPreview[]` | Imágenes y nombre de habitación de los 9 hoteles |
| `title` | `string` | "Stanze per ogni modo di viaggiare" |

Carousel horizontal de scroll infinito (CSS marquee + pausa en hover). Cada card muestra imagen, hotel y tipo de habitación.

---

### `<InstagramFeed />`
**Tipo:** `"use client"`  
**Ubicación:** `src/components/home/InstagramFeed.tsx`

Grid de las últimas 9 fotos de `@swadeshi_hotels` vía embed de Curator.io o meta oEmbed. Enlace al perfil en la esquina.

---

### `<PressCard />`
**Tipo:** Server Component  
**Ubicación:** `src/components/home/PressCard.tsx`

| Prop | Tipo | Descripción |
|---|---|---|
| `article` | `PressArticle` | Fuente, titular, extracto, URL, fecha |

```typescript
type PressArticle = {
  source: string;   // "La Stampa"
  title: string;
  excerpt: string;
  url: string;
  date: string;     // ISO 8601
};
```

---

## Search Widget

### `<SearchWidget />`
**Tipo:** `"use client"`  
**Ubicación:** `src/components/search/SearchWidget.tsx`

> **Componente central del proyecto.** Diseñado para ser montado en cualquier página.

| Prop | Tipo | Default | Descripción |
|---|---|---|---|
| `layoutId` | `number` | `13833` | BookingExpert layout ID del hotel |
| `variant` | `'hero' \| 'inline' \| 'bar'` | `'hero'` | Variante visual |
| `defaultCheckin` | `Date \| null` | `null` | Fecha pre-rellenada |
| `defaultCheckout` | `Date \| null` | `null` | Fecha pre-rellenada |
| `className` | `string` | `''` | Clases Tailwind adicionales |

**Variantes:**
- `hero` — Ancho completo, fondo semi-transparente, en el hero de la home
- `inline` — Card flotante en páginas de hotel individual
- `bar` — Barra sticky horizontal (para secciones intermedias)

**Usa internamente:**
- `useSearchWidget(layoutId)` — estado y validación
- `buildBookingUrl(params)` — construcción de URL

---

### `buildBookingUrl(params)` ← función pura
**Ubicación:** `src/lib/bookingexpert/buildBookingUrl.ts`

```typescript
type BookingUrlParams = {
  layoutId: number;
  checkin: Date;
  checkout: Date;
  adults: number;
  locale: string;
  currency?: string;       // default: 'EUR'
  guestTypeId?: number;    // default: 18177 (adultos Swadeshi)
};

function buildBookingUrl(params: BookingUrlParams): string
```

Convierte fechas a timestamps en ms (medianoche CET), construye los query params `guesttypes[]` y `ages[]`, y devuelve la URL completa de BookingExpert.

---

### `useSearchWidget(layoutId)` ← hook
**Ubicación:** `src/components/search/useSearchWidget.ts`

Retorna:
```typescript
{
  checkin: Date | null;
  checkout: Date | null;
  adults: number;
  setCheckin: (d: Date) => void;
  setCheckout: (d: Date) => void;
  setAdults: (n: number) => void;
  isValid: boolean;             // checkin < checkout && adults >= 1
  bookingUrl: string | null;    // null si !isValid
  handleSubmit: () => void;     // abre bookingUrl en nueva pestaña
}
```

---

## Hoteles

### `<HotelCard />`
**Tipo:** Server Component  
**Ubicación:** `src/components/hotel/HotelCard.tsx`

| Prop | Tipo | Descripción |
|---|---|---|
| `hotel` | `Hotel` | Datos del hotel desde Sanity |
| `locale` | `string` | Para links localizados |

```typescript
type Hotel = {
  slug: string;
  name: string;
  location: string;         // "Sassari, Sardegna"
  coverImage: string;
  tagline: string;
  features: string[];       // ["SPA Relaksasi", "Piscina", "Vista mare"]
  layoutId: number;         // BookingExpert layout ID
};
```

Animación: scale y overlay al hover (Framer Motion `whileHover`).

---

### `<HotelHero />`
**Tipo:** `"use client"`  
**Ubicación:** `src/components/hotel/HotelHero.tsx`

| Prop | Tipo | Descripción |
|---|---|---|
| `images` | `string[]` | Galería de imágenes del hotel |
| `name` | `string` | Nombre del hotel |
| `location` | `string` | Localización |
| `layoutId` | `number` | Para el `<SearchWidget variant="inline" />` |

---

### `<HotelGallery />`
**Tipo:** `"use client"`  
**Ubicación:** `src/components/hotel/HotelGallery.tsx`

Lightbox con grid masonry de imágenes. Click → lightbox full-screen con navegación.

---

## Ofertas

### `<OffersGrid />`
**Tipo:** Server Component (datos via ISR desde `/api/offers`)  
**Ubicación:** `src/components/offers/OffersGrid.tsx`

| Prop | Tipo | Descripción |
|---|---|---|
| `offers` | `Offer[]` | Datos normalizados de BookingExpert |
| `locale` | `string` | Para labels de precio y fechas |

---

### `<OfferCard />`
**Tipo:** Server Component  
**Ubicación:** `src/components/offers/OfferCard.tsx`

| Prop | Tipo | Descripción |
|---|---|---|
| `offer` | `Offer` | Oferta individual |
| `locale` | `string` | — |

```typescript
type Offer = {
  id: string;
  name: string;
  description: string;
  price: { amount: number; currency: string; perNight: number };
  minLOS: number;
  validFrom: string;
  validTo: string;
  hotelName: string;
  coverImage?: string;   // enriquecido desde Sanity si existe
  bookingUrl: string;    // deep-link a BookingExpert
};
```

---

## Wellness

### `<SpaHero />`
**Tipo:** `"use client"`  
**Ubicación:** `src/components/wellness/SpaHero.tsx`

Hero con vídeo/imagen de fondo loop, texto centrado y CTA "Scopri le SPA Relaksasi".

---

### `<SpaFeatures />`
**Tipo:** Server Component  
**Ubicación:** `src/components/wellness/SpaFeatures.tsx`

Grid de iconos con las 6 características de la SPA Relaksasi (Hydromassage, Sauna, Emotional shower, Tisaneria, etc.). Animación stagger al entrar en viewport.

---

## Utilidades compartidas

| Componente | Tipo | Descripción |
|---|---|---|
| `<SectionTitle />` | Server | Título de sección con línea decorativa dorada |
| `<AnimatedSection />` | `"use client"` | Wrapper con fade-in/slide-up al entrar en viewport |
| `<BookNowButton />` | `"use client"` | Botón CTA con variantes primary/secondary/ghost |
| `<LanguageSwitcher />` | `"use client"` | Selector de locale en el header |
| `<ImageWithBlur />` | Server | `next/image` con blur placeholder de Sanity |
