# Integraciones — Swadeshi Hotels

---

## Variables de entorno

```bash
# .env.example
# Astro usa .env (no .env.local como Next.js)
# Variables públicas (expuestas al browser): prefijo PUBLIC_
# Variables privadas (solo server-side): sin prefijo

# ─── Sanity ───────────────────────────────────────────────────
NEXT_PUBLIC_SANITY_PROJECT_ID=         # ID del proyecto Sanity
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=                      # Token con permisos de lectura (server-side)

# ─── BookingExpert OTA API ────────────────────────────────────
BE_API_USERNAME=                       # Credenciales B2B (no exponer al cliente)
BE_API_PASSWORD=
BE_API_HOTEL_ID=                       # ID del hotel en el sistema BE
BE_LAYOUT_ID=13833                     # Layout ID Swadeshi Club Hotels

# ─── Analytics ───────────────────────────────────────────────
NEXT_PUBLIC_GA_MEASUREMENT_ID=         # G-XXXXXXXXXX

# ─── Newsletter (Mailchimp/Brevo) ─────────────────────────────
NEWSLETTER_API_KEY=
NEWSLETTER_AUDIENCE_ID=

# ─── Instagram (Meta Graph API) ───────────────────────────────
INSTAGRAM_ACCESS_TOKEN=                # Token de larga duración (60 días, renovar)
INSTAGRAM_USER_ID=

# ─── URL base ─────────────────────────────────────────────────
NEXT_PUBLIC_BASE_URL=https://www.swadeshi.it
```

> ⚠️ Las variables `BE_API_*`, `SANITY_API_TOKEN` y `NEWSLETTER_API_KEY` **no deben tener el prefijo `PUBLIC_`** — Astro solo las expone al servidor. Las variables `PUBLIC_*` son accesibles en el browser (`import.meta.env.PUBLIC_*`).

---

## 1. BookingExpert

### Motor de reservas (frontend)

El componente `<SearchWidget />` construye URLs hacia `be.bookingexpert.it` usando la función pura `buildBookingUrl`:

```
https://be.bookingexpert.it/book/simple/step1
  ?layout=13833
  &checkin=<ms_timestamp_CET>
  &checkout=<ms_timestamp_CET>
  &guesttypes[0][18177]=<adults>
  &ages[0][18177]=<age>        ← repetido por cada adulto (default: 18)
  &lang=<locale>
  &currency=EUR
```

El usuario completa la reserva en BookingExpert en una **nueva pestaña** → el sitio Swadeshi permanece abierto.

### API OTA XML (ofertas en tiempo real)

**Endpoint:** `POST https://api.bookingexpert.it/ota/requests/read`  
**Protocolo:** XML/OTA 2015A  
**Auth:** `<POS>` node con usuario/contraseña + `id_hotel`

La API Route `/api/offers` actúa como proxy server-side:

```
Cliente (browser)
     │
     │  GET /api/offers?locale=it
     ▼
Next.js API Route (/api/offers/route.ts)
     │
     │  POST XML → api.bookingexpert.it (credenciales en .env, nunca al browser)
     │  ← XML response
     │
     │  Parsear con fast-xml-parser
     │  Normalizar a tipo Offer[]
     │  Enriquecer con imágenes desde Sanity (si existen)
     ▼
JSON { offers: Offer[] }   (revalidate: 3600)
     │
     ▼
<OffersGrid /> renderiza las ofertas
```

**Notas importantes:**
- Si BookingExpert no devuelve ofertas (sin disponibilidad, fuera de temporada), la `OffersGrid` muestra un mensaje vacío elegante — nunca un error roto
- Las credenciales OTA requieren un contrato B2B activo con Zucchetti/BookingExpert
- **Fallback sin credenciales:** gestionar las ofertas manualmente en Sanity como schema `offer` (sin datos en tiempo real, pero con control editorial completo)

---

## 2. Sanity CMS

**Proyecto:** Crear en [sanity.io/manage](https://sanity.io/manage)  
**Dataset:** `production`  
**Studio:** Embebido en la app Next.js en `/studio` (ruta excluida de i18n en middleware)

### Conexión Astro

```typescript
// src/lib/sanity/client.ts
import { createClient } from '@sanity/client';

export const client = createClient({
  projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID,
  dataset: import.meta.env.PUBLIC_SANITY_DATASET,
  apiVersion: '2026-03-05',
  useCdn: true,          // HTML estático: Sanity CDN es apropiado
  token: import.meta.env.SANITY_API_TOKEN,
});
```

### Webhook para ISR

En el panel de Sanity → Settings → API → Webhooks:
- **URL:** `https://www.swadeshi.it/api/revalidate`
- **Trigger:** `on create`, `on update`, `on delete`
- **Secret:** variable de entorno `SANITY_WEBHOOK_SECRET`

---

## 3. Analytics

### Partytown + Google Analytics 4

Astro integra [Partytown](https://partytown.builder.io/) de serie, que mueve GA4 a un **web worker** — el script no bloquea el hilo principal:

```bash
pnpm astro add partytown
```

```astro
<!-- src/layouts/BaseLayout.astro -->
<head>
  <!-- GA4 cargado en web worker vía Partytown -->
  <script
    type="text/partytown"
    src={`https://www.googletagmanager.com/gtag/js?id=${import.meta.env.PUBLIC_GA_MEASUREMENT_ID}`}
  />
  <script type="text/partytown">
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '{import.meta.env.PUBLIC_GA_MEASUREMENT_ID}');
  </script>
</head>
```

---

## 4. Instagram Feed

**Opción A — Meta Graph API** (recomendada a largo plazo):
- Requiere cuenta Business en Instagram + app en Meta for Developers
- Token de acceso de larga duración: válido 60 días, debe renovarse con cron job
- Endpoint: `GET https://graph.instagram.com/me/media?fields=id,media_url,thumbnail_url,permalink&access_token=<TOKEN>`
- Se consume en una API Route Next.js con `revalidate: 3600`

**Opción B — Curator.io** (más rápida de implementar):
- Servicio SaaS con script embed
- No requiere gestión de tokens
- Incluir `<script>` vía `next/script` con `strategy="lazyOnload"`

---

## 5. Newsletter

**Servicio recomendado:** Brevo (ex Sendinblue) — GDPR-compliant, API simple, plan gratuito hasta 300 envíos/día.

**Flujo:**
```
Usuario ingresa email en footer
     │
     │  POST /api/newsletter
     ▼
Next.js API Route
     │
     │  POST https://api.brevo.com/v3/contacts (con NEWSLETTER_API_KEY)
     ▼
Suscriptor añadido a lista Swadeshi Hotels
```

---

## 6. WhatsApp

Integración directa sin API:
```
wa.me/393929967671?text=<mensaje_codificado_por_locale>
```

El componente `<FloatingWhatsApp />` abre esta URL en `target="_blank"`. El mensaje pre-rellenado se traduce via `messages/*.json` → clave `whatsapp.message`.

---

## 7. Mapa de hoteles (Fase 2)

**Librería:** Mapbox GL JS  
**Uso:** Sección en `/hotels` con mapa interactivo de los 9 puntos de las propiedades  
**Datos:** Coordenadas en el schema `hotel` de Sanity (`type: 'geopoint'`)  
**Token:** `NEXT_PUBLIC_MAPBOX_TOKEN` (público, restringido por dominio en el panel de Mapbox)

---

## Resumen de dependencias externas

| Servicio | Plan mínimo | Coste estimado | Estado |
|---|---|---|---|
| Sanity | Free (hasta 10k req/mes) → Growth | ~$0–15/mes | ⬜ Pendiente crear proyecto |
| Vercel | Pro (ISR ilimitado, analytics) | ~$20/mes | ⬜ Pendiente |
| BookingExpert OTA API | Contrato B2B existente | Incluido en contrato | ⚠️ Confirmar acceso API |
| Google Analytics 4 | Free | $0 | ⬜ Pendiente configurar |
| Brevo Newsletter | Free (300/día) | $0 | ⬜ Pendiente |
| Instagram Graph API | Free (con cuenta Business) | $0 | ⬜ Pendiente token |
| Mapbox | Free (50k loads/mes) | $0 (Fase 2) | ⏸ Fase 2 |
