import { LOCALES, DEFAULT_LOCALE } from './config';
import type { Locale } from './config';

type Messages = typeof import('../../messages/it.json');

const cache: Partial<Record<Locale, Messages>> = {};

/**
 * Loads the translation messages for a given locale.
 * Results are cached in memory for the lifetime of the server process.
 */
export async function loadMessages(locale: Locale): Promise<Messages> {
  if (cache[locale]) return cache[locale]!;

  try {
    const messages = (await import(`../../messages/${locale}.json`)) as Messages;
    cache[locale] = messages;
    return messages;
  } catch {
    // Fallback to default locale if translation file is missing
    const fallback = (await import(`../../messages/${DEFAULT_LOCALE}.json`)) as Messages;
    cache[locale] = fallback;
    return fallback;
  }
}

/**
 * Returns a typed translation function scoped to a namespace.
 *
 * @example
 * const t = await useTranslations('it', 'nav');
 * t('home') // → 'Home'
 */
export async function useTranslations<
  NS extends keyof Messages,
>(locale: Locale, namespace: NS) {
  const messages = await loadMessages(locale);
  const section = messages[namespace] as Record<string, string>;

  return function t(key: string, replacements?: Record<string, string | number>): string {
    let value = section[key] ?? key;
    if (replacements) {
      for (const [k, v] of Object.entries(replacements)) {
        value = value.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
      }
    }
    return value;
  };
}

/**
 * Extracts the locale from a URL pathname — synchronous, no dynamic import.
 * e.g. '/it/hotels/palazzo-caveja' → 'it'
 */
export function getLocaleFromUrl(url: URL): Locale {
  const [, locale] = url.pathname.split('/');
  return (LOCALES as readonly string[]).includes(locale ?? '')
    ? (locale as Locale)
    : DEFAULT_LOCALE;
}
