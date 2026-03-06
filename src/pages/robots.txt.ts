import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const siteUrl = site?.origin ?? 'https://www.swadeshi.it';

  const content = `User-agent: *
Allow: /

# Localized sitemaps
Sitemap: ${siteUrl}/sitemap.xml

# Block booking engine resources from indexing via this domain
Disallow: /api/
`;

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
