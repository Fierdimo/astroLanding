export const LOCALES = ['it', 'en', 'de', 'fr', 'es'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'it';

export const LOCALE_LABELS: Record<Locale, string> = {
  it: 'Italiano',
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  es: 'Español',
};

/**
 * Localized URL slugs for each route.
 * Single source of truth — used by middleware, BaseLayout (hreflang) and all <Link> calls.
 */
export const PATHNAMES = {
  hotels:   { it: 'hotels',        en: 'hotels',   de: 'hotels',   fr: 'hotels',     es: 'hoteles'     },
  offers:   { it: 'offerte',       en: 'offers',   de: 'angebote', fr: 'offres',     es: 'ofertas'     },
  wellness: { it: 'wellness',      en: 'wellness', de: 'wellness', fr: 'bien-etre',  es: 'bienestar'   },
  events:   { it: 'eventi',        en: 'events',   de: 'events',   fr: 'evenements', es: 'eventos'     },
  careers:  { it: 'lavora-con-noi',en: 'careers',  de: 'karriere', fr: 'carrieres',  es: 'trabaja-con-nosotros' },
  contact:  { it: 'contact',        en: 'contact',  de: 'contact',  fr: 'contact',    es: 'contact'     },
} satisfies Record<string, Record<Locale, string>>;

/** Returns the localized URL path for a given route and locale */
export function getLocalePath(route: keyof typeof PATHNAMES, locale: Locale): string {
  return `/${locale}/${PATHNAMES[route][locale]}`;
}

/** Returns the home URL for a given locale */
export function getHomeUrl(locale: Locale): string {
  return `/${locale}`;
}

/**
 * Returns the equivalent URL for `currentPath` in `targetLocale`,
 * correctly translating localized section slugs.
 *
 * e.g. getAlternateUrl('/it/offerte', 'it', 'en') → '/en/offers'
 *      getAlternateUrl('/it/hotels/green-park-hotel', 'it', 'de') → '/de/hotels/green-park-hotel'
 */
export function getAlternateUrl(
  currentPath: string,
  currentLocale: Locale,
  targetLocale: Locale,
): string {
  const parts = currentPath.replace(/^\//, '').split('/');
  // parts[0] = locale, parts[1] = section slug (optional), parts[2+] = sub-path
  const sectionSlug = parts[1];

  if (!sectionSlug) {
    return `/${targetLocale}`;
  }

  // Reverse-lookup: find which PATHNAMES key the current slug belongs to
  let sectionKey: (keyof typeof PATHNAMES) | undefined;
  for (const key of Object.keys(PATHNAMES) as (keyof typeof PATHNAMES)[]) {
    if (PATHNAMES[key][currentLocale] === sectionSlug) {
      sectionKey = key;
      break;
    }
  }

  const targetSlug = sectionKey ? PATHNAMES[sectionKey][targetLocale] : sectionSlug;
  const rest = parts.slice(2);
  return `/${targetLocale}/${targetSlug}${rest.length ? '/' + rest.join('/') : ''}`;
}
