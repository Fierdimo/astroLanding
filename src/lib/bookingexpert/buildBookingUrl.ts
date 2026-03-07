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

  const n = Math.max(1, Math.min(9, adults));

  /**
   * BookingExpert (PHP) requires LITERAL brackets in query params:
   *   guesttypes[0][18177]=2   ← correct
   *   guesttypes%5B0%5D%5B18177%5D=2  ← broken (URLSearchParams encoding)
   *
   * Timestamps must be Unix seconds (not milliseconds).
   * We build the query string manually to preserve both requirements.
   */
  const parts: string[] = [
    `layout=${layoutId}`,
    // ms since epoch (midnight Europe/Rome) — BookingExpert expects milliseconds
    `checkin=${checkin}`,
    `checkout=${checkout}`,
    // One room, N adults
    `guesttypes[0][${BE_GUEST_TYPE_ID}]=${n}`,
    // One age entry per adult — no trailing [] (ages[0][18177]=18, not ages[0][18177][]=18)
    ...Array.from({ length: n }, () => `ages[0][${BE_GUEST_TYPE_ID}]=18`),
    `lang=${BE_LANG_MAP[locale]}`,
    `currency=${currency}`,
  ];

  if (promoCode) parts.push(`promo=${encodeURIComponent(promoCode)}`);
  if (roomTypeId) parts.push(`roomtype=${roomTypeId}`);

  return `${BE_BASE_URL}?${parts.join('&')}`;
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

/**
 * Builds a direct URL to a specific hotel's detail page on BookingExpert.
 * Uses /book/hotel/details which works without a session (nsid).
 * Falls back to the group /book/simple/step1 URL if beHotelId is not provided.
 */
export function buildDirectHotelUrl({
  beHotelId,
  locale,
  currency = 'EUR',
}: {
  beHotelId?: number;
  locale: string;
  currency?: string;
}): string {
  if (!beHotelId) {
    return `${BE_BASE_URL}?layout=${BE_DEFAULT_LAYOUT_ID}&lang=${BE_LANG_MAP[locale as keyof typeof BE_LANG_MAP] ?? locale}&currency=${currency}`;
  }
  return `https://be.bookingexpert.it/book/hotel/details?hotel=${beHotelId}&layout=${BE_DEFAULT_LAYOUT_ID}&lang=${BE_LANG_MAP[locale as keyof typeof BE_LANG_MAP] ?? locale}&currency=${currency}`;
}
