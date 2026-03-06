import { defineMiddleware } from 'astro:middleware';
import { LOCALES, DEFAULT_LOCALE } from '@/i18n/config';

export const onRequest = defineMiddleware(({ url, redirect }, next) => {
  const pathname = url.pathname;

  // Redirect bare "/" to the default locale
  if (pathname === '/') {
    return redirect(`/${DEFAULT_LOCALE}`, 301);
  }

  // Detect if the path starts with a valid locale prefix
  const [, maybeLocale] = pathname.split('/');
  const isValidLocale = (LOCALES as readonly string[]).includes(maybeLocale ?? '');

  // If no valid locale prefix and not a static asset / API route, redirect to default locale
  if (!isValidLocale && !pathname.startsWith('/api/') && !pathname.includes('.')) {
    return redirect(`/${DEFAULT_LOCALE}${pathname}`, 301);
  }

  return next();
});
