import type { Locale } from '@/i18n/config';
import type { BookingParams } from '@/lib/bookingexpert/types';

export type SearchVariant = 'hero' | 'inline' | 'bar';

export interface SearchWidgetProps {
  locale: Locale;
  /** Visual variant of the widget */
  variant?: SearchVariant;
  /** Default BookingExpert layout ID (override for individual hotel pages) */
  layoutId?: number;
  /** Translation strings passed from Astro (avoids re-loading messages on the client) */
  labels: {
    title: string;
    checkin: string;
    checkout: string;
    adults: string;
    search: string;
    errorCheckout: string;
    errorCheckin: string;
    errorNoAdults: string;
  };
}

export interface SearchFormState extends Omit<BookingParams, 'checkin' | 'checkout'> {
  checkinDate: Date | null;
  checkoutDate: Date | null;
}

export type SearchErrors = Partial<Record<'checkinDate' | 'checkoutDate' | 'adults', string>>;
