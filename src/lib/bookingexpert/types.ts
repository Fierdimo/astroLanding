import type { Locale } from '@/i18n/config';

/** Maps Locale codes to BookingExpert lang parameter values */
export const BE_LANG_MAP: Record<Locale, string> = {
  it: 'it',
  en: 'en',
  de: 'de',
  fr: 'fr',
  es: 'es',
};

/** Default adult guest type ID used by Swadeshi's BookingExpert layout */
export const BE_GUEST_TYPE_ID = 18177;

/** Swadeshi Club Hotels default layout ID */
export const BE_DEFAULT_LAYOUT_ID = 13833;

export const BE_BASE_URL = 'https://be.bookingexpert.it/book/simple/step1';

/** Parameters accepted by the BookingExpert URL builder */
export interface BookingParams {
  /** BookingExpert layout ID (default: 13833 for Swadeshi Club Hotels) */
  layoutId?: number;
  /** Check-in date (ms since epoch, midnight Europe/Rome) */
  checkin: number;
  /** Check-out date (ms since epoch, midnight Europe/Rome) */
  checkout: number;
  /** Number of adults (min 1, max 9) */
  adults: number;
  /** UI locale */
  locale: Locale;
  /** Currency code (default: EUR) */
  currency?: string;
  /** Optional promo code */
  promoCode?: string;
  /** Optional specific hotel room type ID */
  roomTypeId?: number;
}

/** Parsed availability response from the BookingExpert XML API */
export interface BeAvailabilityOffer {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  minLOS: number;
  validFrom: string;
  validTo: string;
}
