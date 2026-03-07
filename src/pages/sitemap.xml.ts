import type { APIRoute } from 'astro';
import { LOCALES, PATHNAMES } from '@/i18n/config';
import { hotels } from '@/data/hotels';

export const GET: APIRoute = async ({ site }) => {
  const siteUrl = site?.origin ?? 'https://www.swadeshi.it';

  const entries: string[] = [];

  const addUrl = (path: string, changefreq: string, priority: string, alternates?: Record<string, string>) => {
    const altLinks = alternates
      ? Object.entries(alternates)
          .map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}" />`)
          .join('\n')
      : '';

    entries.push(`  <url>
    <loc>${siteUrl}${path}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${altLinks ? altLinks + '\n' : ''}  </url>`);
  };

  // Home pages
  const homeAlternates = Object.fromEntries(LOCALES.map((l) => [l, `${siteUrl}/${l}`]));
  homeAlternates['x-default'] = `${siteUrl}/it`;
  for (const locale of LOCALES) {
    addUrl(`/${locale}`, 'weekly', '1.0', homeAlternates);
  }

  // Section pages
  const sectionKeys = ['hotels', 'offers', 'wellness', 'events', 'careers', 'contact'] as const;
  for (const section of sectionKeys) {
    const sectionAlternates = Object.fromEntries(
      LOCALES.map((l) => [l, `${siteUrl}/${l}/${PATHNAMES[section][l]}`]),
    );
    sectionAlternates['x-default'] = `${siteUrl}/it/${PATHNAMES[section].it}`;
    for (const locale of LOCALES) {
      addUrl(`/${locale}/${PATHNAMES[section][locale]}`, 'weekly', '0.8', sectionAlternates);
    }
  }

  // Privacy policy pages
  const privacyAlternates = Object.fromEntries(
    LOCALES.map((l) => [l, `${siteUrl}/${l}/privacy-policy`]),
  );
  privacyAlternates['x-default'] = `${siteUrl}/it/privacy-policy`;
  for (const locale of LOCALES) {
    addUrl(`/${locale}/privacy-policy`, 'yearly', '0.3', privacyAlternates);
  }

  // Hotel detail pages
  for (const hotel of hotels) {
    const hotelAlternates = Object.fromEntries(
      LOCALES.map((l) => [l, `${siteUrl}/${l}/${PATHNAMES.hotels[l]}/${hotel.slug}`]),
    );
    hotelAlternates['x-default'] = `${siteUrl}/it/${PATHNAMES.hotels.it}/${hotel.slug}`;
    for (const locale of LOCALES) {
      addUrl(
        `/${locale}/${PATHNAMES.hotels[locale]}/${hotel.slug}`,
        'monthly',
        '0.7',
        hotelAlternates,
      );
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${entries.join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
