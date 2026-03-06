# Swadeshi Hotels — Project Documentation

> Rediseño completo del sitio web del grupo hotelero **Swadeshi S.p.A.**  
> Reemplaza la implementación WordPress original en `web.agrelliebasta.it/swadeshi`

---

## Índice de documentación

| Documento | Descripción |
|---|---|
| [architecture.md](./architecture.md) | Stack técnico, estructura de carpetas, decisiones de diseño |
| [components.md](./components.md) | Inventario de componentes UI y sus props |
| [i18n-content.md](./i18n-content.md) | Internacionalización, locales, mensajes y gestión de contenido (Sanity) |
| [integrations.md](./integrations.md) | BookingExpert, Sanity, Analytics, WhatsApp, Instagram, Mailchimp |
| [roadmap.md](./roadmap.md) | Plan de sprints, fases y criterios de aceptación |

---

## Resumen del proyecto

### Cliente
**Swadeshi S.p.A.** — grupo hotelero italiano con 9 propiedades en Cerdeña, Rímini, Verona, Dolomitas y Tirol del Sur. Marca wellness propia: **Relaksasi SPA**.

### Problema
El sitio WordPress actual:
- No es responsive (no se adapta a distintos tamaños de pantalla)
- UI/UX desactualizada y poco atractiva
- Sin efectos ni animaciones que retengan al usuario
- SEO deficiente (estructura no optimizada)
- Booking engine externo sin integración fluida

### Objetivos
- Rediseño completo responsive, mobile-first
- SEO técnico de primer nivel (SSG + ISR + hreflang + sitemap)
- Integración nativa con el motor de reservas BookingExpert (`layout=13833`)
- Visualización de ofertas en tiempo real desde la API de BookingExpert
- CMS headless (Sanity) para gestión de contenido sin intervención del desarrollador
- Internacionalización completa: **IT / EN / DE / FR / ES**
- Animaciones inmersivas (GSAP + Framer Motion) que mejoren la retención

### URL de producción objetivo
`https://www.swadeshi.it` (a confirmar con el cliente)

---

## Contacto & accesos

| Recurso | Detalle |
|---|---|
| Email general | info@swadeshi.it |
| Email booking | booking@swadeshi.it |
| Teléfono | +39 06 90289098 |
| WhatsApp | +39 392 996 7671 |
| Instagram | [@swadeshi_hotels](https://www.instagram.com/swadeshi_hotels/) |
| BookingExpert layout ID | `13833` (Swadeshi Club Hotels) |
| BookingExpert base URL | `https://be.bookingexpert.it` |
| WordPress original | `https://web.agrelliebasta.it/swadeshi` |

---

## Quick start (una vez inicializado el proyecto)

```bash
# Instalar dependencias
pnpm install

# Desarrollo local
pnpm dev

# Build de producción (HTML estático)
pnpm build

# Preview del build
pnpm preview

# Linting
pnpm lint
```

Variables de entorno requeridas: ver [integrations.md](./integrations.md#variables-de-entorno)
