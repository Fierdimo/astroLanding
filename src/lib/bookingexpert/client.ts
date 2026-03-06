import { XMLParser } from 'fast-xml-parser';
import type { BeAvailabilityOffer } from './types';

const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_' });

const BE_API_BASE = 'https://be.bookingexpert.it/api';

/**
 * Fetches availability offers for a given layout from the BookingExpert XML API.
 * Used at build time (or on-demand via SSR API route) to populate offer cards.
 *
 * NOTE: The API endpoint and exact XML structure should be verified against
 * official BookingExpert documentation / account credentials.
 */
export async function fetchAvailabilityOffers(
  layoutId: number,
): Promise<BeAvailabilityOffer[]> {
  const url = `${BE_API_BASE}/offers?layout=${layoutId}&format=xml`;

  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/xml' },
      // Cache 30 minutes in Astro SSR / Node fetch
      next: { revalidate: 1800 },
    } as RequestInit);

    if (!res.ok) {
      console.warn(`[BookingExpert] offers fetch failed: ${res.status}`);
      return [];
    }

    const xml = await res.text();
    const data = parser.parse(xml);

    // The XML structure below is illustrative — adapt to actual API response
    const rawOffers: unknown[] = data?.offers?.offer ?? [];

    return (Array.isArray(rawOffers) ? rawOffers : [rawOffers]).map(
      (o: unknown) => {
        const offer = o as Record<string, unknown>;
        return {
          id: String(offer['@_id'] ?? offer.id ?? ''),
          name: String(offer.name ?? ''),
          description: String(offer.description ?? ''),
          price: Number(offer.price ?? 0),
          currency: String(offer.currency ?? 'EUR'),
          minLOS: Number(offer.minLOS ?? 1),
          validFrom: String(offer.validFrom ?? ''),
          validTo: String(offer.validTo ?? ''),
        } satisfies BeAvailabilityOffer;
      },
    );
  } catch (err) {
    console.error('[BookingExpert] fetchAvailabilityOffers error:', err);
    return [];
  }
}
