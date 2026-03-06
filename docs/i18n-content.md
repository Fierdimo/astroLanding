# Internacionalización & Contenido — Swadeshi Hotels

---

## Locales soportados

| Código | Idioma | Mercado objetivo |
|---|---|---|
| `it` | Italiano | Mercado doméstico, expats italianos — **locale por defecto** |
| `en` | Inglés | UK, EEUU, Australia; lengua franca para todos los demás mercados |
| `de` | Alemán | Alemania, Austria, Suiza — principal mercado extranjero del turismo italiano |
| `fr` | Francés | Francia, Suiza, Bélgica, Quebec |
| `es` | Español | España y Latinoamérica — mercado en crecimiento con alta afinidad por el turismo italiano |
| `es` | español | Latinoamerica, Sspaña |

> **Fase 2 (a evaluar):** NL (neerlandés), RU (ruso)

---

## Configuración de routing

```typescript
// src/i18n/routing.ts
import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['it', 'en', 'de', 'fr', 'es'],
  defaultLocale: 'it',
  localePrefix: 'always',
  alternateLinks: true,
  pathnames: {
    '/':           '/',
    '/hotels':     { it: '/hotels',    en: '/hotels',   de: '/hotels',   fr: '/hotels',      es: '/hoteles' },
    '/hotels/[slug]': { it: '/hotels/[slug]', en: '/hotels/[slug]', de: '/hotels/[slug]', fr: '/hotels/[slug]', es: '/hoteles/[slug]' },
    '/offers':     { it: '/offerte',   en: '/offers',   de: '/angebote', fr: '/offres',      es: '/ofertas' },
    '/wellness':   { it: '/wellness',  en: '/wellness', de: '/wellness', fr: '/bien-etre',   es: '/bienestar' },
    '/events':     { it: '/eventi',    en: '/events',   de: '/events',   fr: '/evenements',  es: '/eventos' },
    '/careers':    { it: '/lavora-con-noi', en: '/careers', de: '/karriere', fr: '/carrieres', es: '/trabaja-con-nosotros' },
  },
});
```

---

## Estructura de mensajes

Cada archivo en `messages/` sigue la misma estructura de namespaces:

```json
// messages/it.json (estructura completa)
{
  "common": {
    "bookNow": "Prenota ora",
    "discoverMore": "Scopri di più",
    "discoverRooms": "Scopri le camere",
    "backToHotels": "Tutti gli hotel",
    "from": "da",
    "perNight": "a notte",
    "nights": "notti",
    "adults": "adulti",
    "checkIn": "Check-in",
    "checkOut": "Check-out",
    "search": "Cerca",
    "loading": "Caricamento..."
  },
  "nav": {
    "home": "Home",
    "hotels": "Destinazioni",
    "wellness": "Wellness",
    "events": "Eventi",
    "offers": "Offerte",
    "careers": "Lavora con noi"
  },
  "hero": {
    "scrollHint": "Scorri"
  },
  "home": {
    "welcomeTitle": "BENVENUTO NEL MONDO SWADESHI",
    "brandTagline": "L'Anima del Territorio, il Cuore dell'Ospitalità",
    "proposalsTitle": "LE NOSTRE PROPOSTE",
    "roomsTitle": "Stanze per ogni modo di viaggiare",
    "offersTitle": "Offerte in evidenza",
    "instagramTitle": "Seguici su Instagram"
  },
  "search": {
    "title": "Trova la tua sistemazione",
    "placeholder": {
      "checkin": "Arrivo",
      "checkout": "Partenza",
      "adults": "Ospiti"
    },
    "errors": {
      "checkoutBeforeCheckin": "La data di partenza deve essere dopo l'arrivo",
      "checkinPast": "La data di arrivo non può essere nel passato",
      "noAdults": "Seleziona almeno 1 ospite"
    }
  },
  "hotels": {
    "pageTitle": "I Nostri Hotel",
    "pageDescription": "Scopri le 9 strutture del Gruppo Swadeshi in tutta Italia",
    "features": {
      "spa": "SPA Relaksasi",
      "pool": "Piscina",
      "sea": "Vista mare",
      "mountain": "Vista montagna",
      "congress": "Centro congressi",
      "restaurant": "Ristorante"
    }
  },
  "offers": {
    "pageTitle": "Offerte e Pacchetti",
    "pageDescription": "Le migliori offerte delle strutture Swadeshi Hotels",
    "minStay": "{nights} notti minimo",
    "validUntil": "Valida fino al {date}",
    "noOffers": "Nessuna offerta disponibile al momento"
  },
  "wellness": {
    "pageTitle": "Wellness & SPA Relaksasi",
    "philosophy": "Entrare in una SPA Relaksasi significa scegliere di fermarsi.",
    "features": {
      "hydro": "Piscine idromassaggio",
      "sauna": "Sauna e bagno turco",
      "shower": "Docce emozionali",
      "tisane": "Area tisanerie",
      "treatment": "Trattamenti corpo",
      "gym": "Palestra attrezzata"
    }
  },
  "events": {
    "pageTitle": "Congressi & Eventi",
    "pageDescription": "Spazi per meeting, conferenze ed eventi aziendali",
    "rooms": "Sale disponibili",
    "capacity": "Capienza"
  },
  "careers": {
    "pageTitle": "Lavora con Noi",
    "intro": "In Swadeshi Hotels l'ospitalità è fatta di persone, sorrisi ed attenzione ai dettagli",
    "apply": "Candidati",
    "departments": {
      "management": "Direzione",
      "sales": "Sales, Marketing & Booking",
      "frontoffice": "Accoglienza e Front Office",
      "kitchen": "Brigate di cucina",
      "restaurant": "Staff di sala e bar",
      "housekeeping": "Housekeeping e Manutenzione"
    }
  },
  "footer": {
    "newsletter": {
      "title": "Resta aggiornato",
      "placeholder": "La tua email",
      "cta": "Iscriviti"
    },
    "legal": {
      "privacy": "Privacy Policy",
      "ethics": "Codice Etico",
      "corporate": "Dati Societari"
    },
    "copyright": "© {year} Swadeshi S.p.A. — Tutti i diritti riservati"
  },
  "whatsapp": {
    "message": "Ciao! Vorrei informazioni sui vostri hotel."
  },
  "metadata": {
    "home": {
      "title": "Swadeshi Hotels — L'Anima del Territorio, il Cuore dell'Ospitalità",
      "description": "Gruppo alberghiero italiano con 9 strutture tra Sardegna, Rimini, Verona e Dolomiti. SPA Relaksasi, congressi ed esperienze uniche."
    },
    "hotels": {
      "title": "I Nostri Hotel | Swadeshi Hotels",
      "description": "Scopri le 9 destinazioni del Gruppo Swadeshi: dal mare della Sardegna alle Dolomiti, dal lago di Garda all'Adriatico."
    },
    "offers": {
      "title": "Offerte e Pacchetti | Swadeshi Hotels",
      "description": "Le migliori offerte del Gruppo Swadeshi Hotels. Prenota direttamente e risparmia."
    },
    "wellness": {
      "title": "SPA Relaksasi | Wellness | Swadeshi Hotels",
      "description": "Filosofia orientale e ospitalità mediterranea. Scopri le SPA Relaksasi in 6 strutture del Gruppo Swadeshi."
    }
  }
}
```

> Los archivos `messages/en.json`, `messages/de.json`, `messages/fr.json` y `messages/es.json` siguen la misma estructura con las traducciones correspondientes.

---

## Gestión de contenido — Sanity v3

### Schemas definidos

#### `hotel`
```typescript
// sanity/schemas/hotel.ts
{
  name: 'hotel',
  fields: [
    { name: 'name', type: 'string' },
    { name: 'slug', type: 'slug' },
    { name: 'location', type: 'string' },
    { name: 'region', type: 'string' },    // "Sardegna", "Veneto", etc.
    { name: 'coverImage', type: 'image' },
    { name: 'gallery', type: 'array', of: [{type: 'image'}] },
    { name: 'tagline', type: 'internationalizedArray' },   // IT/EN/DE/FR
    { name: 'description', type: 'internationalizedArray' },
    { name: 'features', type: 'array', of: [{type: 'string'}] },
    { name: 'layoutId', type: 'number' },  // BookingExpert layout ID
    { name: 'hasRelaksasiSpa', type: 'boolean' },
    { name: 'hasCongress', type: 'boolean' },
    { name: 'coordinates', type: 'geopoint' },
    { name: 'instagramUrl', type: 'url' },
    { name: 'seo', type: 'seoFields' },
  ]
}
```

#### `offer` (enriquecimiento editorial)
```typescript
// sanity/schemas/offer.ts
// Enriquece los datos crudos de BookingExpert con imagen y descripción editorial
{
  name: 'offer',
  fields: [
    { name: 'bookingExpertId', type: 'string' },  // ID del OTA feed
    { name: 'coverImage', type: 'image' },         // Imagen editorial
    { name: 'highlightText', type: 'internationalizedArray' }, // Claim destacado
    { name: 'hotelRef', type: 'reference', to: [{type: 'hotel'}] },
  ]
}
```

#### `siteSettings`
```typescript
{
  name: 'siteSettings',
  fields: [
    { name: 'siteName', type: 'string' },
    { name: 'defaultSeoTitle', type: 'internationalizedArray' },
    { name: 'defaultSeoDescription', type: 'internationalizedArray' },
    { name: 'socialLinks', type: 'object' },
    { name: 'contactInfo', type: 'object' },
    { name: 'whatsappPhone', type: 'string' },
    { name: 'newsletterEnabled', type: 'boolean' },
  ]
}
```

### GROQ Queries principales

```groq
// Todos los hoteles
*[_type == "hotel"] | order(name asc) {
  slug, name, location, region, coverImage, tagline, features, layoutId, hasRelaksasiSpa
}

// Hotel por slug
*[_type == "hotel" && slug.current == $slug][0] {
  ...,
  gallery[],
  description,
  seo
}

// Offers editoriales para enriquecer el feed de BookingExpert
*[_type == "offer" && defined(bookingExpertId)] {
  bookingExpertId,
  coverImage,
  highlightText,
  "hotelSlug": hotelRef->slug.current
}
```

---

## Flujo de actualización de contenido

```
Cliente (Sanity Studio)
        │
        │  edita hotel / imagen / texto
        ▼
   Sanity CDN
        │
        │  webhook → Vercel Deploy Hook
        ▼
  Next.js ISR revalida
        │
        │  revalidate: 3600 (contenido editorial)
        ▼
  Página actualizada sin redeploy completo
```

---

## hreflang y SEO multilingüe

Cada página `.astro` inyecta los alternates via `BaseLayout`:

```astro
---
// src/layouts/BaseLayout.astro
const { locale, canonicalPath } = Astro.props;
const alternates = LOCALES.map(l => ({
  hreflang: l,
  href: `${SITE_URL}/${l}${canonicalPath}`,
}));
---
<head>
  {alternates.map(a => (
    <link rel="alternate" hreflang={a.hreflang} href={a.href} />
  ))}
  <link rel="alternate" hreflang="x-default" href={`${SITE_URL}/it${canonicalPath}`} />
  <link rel="canonical" href={`${SITE_URL}/${locale}${canonicalPath}`} />
</head>
```

El sitemap en `src/pages/sitemap.xml.ts` genera entradas con `<xhtml:link>` alternates por locale para compatibilidad con Google Search Console.
