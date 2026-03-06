import type { APIRoute } from 'astro';
import { fetchAvailabilityOffers } from '@/lib/bookingexpert/client';
import { hotels } from '@/data/hotels';
import { mockOffers } from '@/data/mockOffers';
import type { Offer } from '@/types/offer';
import { buildBookingUrl } from '@/lib/bookingexpert/buildBookingUrl';
import { toBookingExpertTimestamp, today, addDays } from '@/lib/utils/dates';

/**
 * /api/offers.json — live SSR endpoint (Vercel serverless function).
 *
 * export const prerender = false  ← runs on every request, not at build time.
 * Falls back to mock offers when BookingExpert credentials are absent.
 */
export const prerender = false;
export const GET: APIRoute = async () => {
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
          layoutId: 13833,
          checkin: toBookingExpertTimestamp(today()),
          checkout: toBookingExpertTimestamp(addDays(today(), o.minLOS || 2)),
          adults: 2,
          locale: 'it',
        }),
      } satisfies Offer;
    });
  } else {
    // Fallback: mock offers so the page always shows content
    offers = mockOffers;
  }

  return new Response(JSON.stringify(offers, null, 2), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
