import {
  BE_BASE_URL,
  BE_DEFAULT_LAYOUT_ID,
  BE_GUEST_TYPE_ID,
  BE_LANG_MAP,
  type BookingParams,
} from './types';

/**
 * Builds a fully-qualified BookingExpert reservation URL.
 *
 * @example
 * buildBookingUrl({
 *   checkin: toBookingExpertTimestamp(new Date('2025-08-01')),
 *   checkout: toBookingExpertTimestamp(new Date('2025-08-05')),
 *   adults: 2,
 *   locale: 'it',
 * })
 * // → 'https://be.bookingexpert.it/book/simple/step1?layout=13833&lang=it&...'
 */
export function buildBookingUrl(params: BookingParams): string {
  const {
    layoutId = BE_DEFAULT_LAYOUT_ID,
    checkin,
    checkout,
    adults,
    locale,
    currency = 'EUR',
    promoCode,
    roomTypeId,
  } = params;

  const url = new URL(BE_BASE_URL);
  const p = url.searchParams;

  // Core parameters
  p.set('layout', String(layoutId));
  p.set('lang', BE_LANG_MAP[locale]);
  p.set('currency', currency);
  p.set('checkin', String(checkin));
  p.set('checkout', String(checkout));

  // Guest type: one room, N adults using BookingExpert's indexed param format
  // guesttypes[roomIndex][guestTypeId] = count
  p.set(`guesttypes[0][${BE_GUEST_TYPE_ID}]`, String(Math.max(1, Math.min(9, adults))));

  // Ages array: one entry per adult (18 = adult age)
  for (let i = 0; i < adults; i++) {
    p.append(`ages[0][${BE_GUEST_TYPE_ID}][]`, '18');
  }

  if (promoCode) p.set('promo', promoCode);
  if (roomTypeId) p.set('roomtype', String(roomTypeId));

  return url.toString();
}

/**
 * Builds a URL pointing directly to a specific hotel's availability on BookingExpert.
 * `layoutId` should be the individual hotel's layout, not the group layout.
 */
export function buildHotelBookingUrl(
  hotelLayoutId: number,
  params: Omit<BookingParams, 'layoutId'>,
): string {
  return buildBookingUrl({ ...params, layoutId: hotelLayoutId });
}
