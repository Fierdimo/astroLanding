import type { APIRoute } from 'astro';
import { fetchAvailabilityOffers } from '@/lib/bookingexpert/client';
import { hotels } from '@/data/hotels';
import { mockOffers } from '@/data/mockOffers';
import type { Offer } from '@/types/offer';
import { buildBookingUrl } from '@/lib/bookingexpert/buildBookingUrl';
import { BE_DEFAULT_LAYOUT_ID } from '@/lib/bookingexpert/types';
import { toBookingExpertTimestamp, today, addDays } from '@/lib/utils/dates';

/**
 * /api/offers.json — live SSR endpoint (Vercel serverless function).
 *
 * export const prerender = false  ← runs on every request, not at build time.
 * Falls back to mock offers when BookingExpert credentials are absent.
 */
export const prerender = false;
export const GET: APIRoute = async ({ request }) => {
  // Read locale from query param, e.g. /api/offers.json?locale=es
  const url = new URL(request.url);
  const locale = url.searchParams.get('locale') ?? 'it';

  // Try to fetch real offers from the BookingExpert group layout
  const beOffers = await fetchAvailabilityOffers(13833);

  let offers: Offer[];

  if (beOffers.length > 0) {
    // Map BookingExpert offer format → our Offer type
    offers = beOffers.map((o) => {
      const hotel = hotels[0]!; // fallback to first hotel if not matched
      return {
        id: o.id,
        name: o.name,
        description: o.description,
        price: {
          amount: o.price,
          currency: o.currency,
          perNight: o.price,
        },
        minLOS: o.minLOS,
        validFrom: o.validFrom,
        validTo: o.validTo,
        hotelName: hotel.name,
        hotelSlug: hotel.slug,
        bookingUrl: buildBookingUrl({
          layoutId: BE_DEFAULT_LAYOUT_ID,
          checkin: toBookingExpertTimestamp(today()),
          checkout: toBookingExpertTimestamp(addDays(today(), o.minLOS || 2)),
          adults: 2,
          locale,
        }),
      } satisfies Offer;
    });
  } else {
    // Fallback: mock offers with booking URLs regenerated at request time
    offers = mockOffers.map((o) => {
      const hotel = hotels.find((h) => h.slug === o.hotelSlug);
      const layoutId = hotel?.layoutId ?? 13833;
      return {
        ...o,
        bookingUrl: buildBookingUrl({
          layoutId: BE_DEFAULT_LAYOUT_ID,
          checkin: toBookingExpertTimestamp(today()),
          checkout: toBookingExpertTimestamp(addDays(today(), o.minLOS || 2)),
          adults: 2,
          locale,
        }),
      };
    });
  }

  return new Response(JSON.stringify(offers, null, 2), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
