import { useState, useCallback } from 'react';
import { buildBookingUrl } from '@/lib/bookingexpert/buildBookingUrl';
import { toBookingExpertTimestamp, today, addDays } from '@/lib/utils/dates';
import { BE_DEFAULT_LAYOUT_ID } from '@/lib/bookingexpert/types';
import type { SearchErrors, SearchFormState } from './SearchWidget.types';
import type { Locale } from '@/i18n/config';

interface UseSearchWidgetOptions {
  locale: Locale;
  layoutId?: number;
  errorMessages: {
    checkoutBeforeCheckin: string;
    checkinPast: string;
    noAdults: string;
  };
}

export function useSearchWidget({
  locale,
  layoutId = BE_DEFAULT_LAYOUT_ID,
  errorMessages,
}: UseSearchWidgetOptions) {
  const defaultCheckin = today();
  const defaultCheckout = addDays(today(), 2);

  const [form, setForm] = useState<SearchFormState>({
    locale,
    layoutId,
    checkinDate: defaultCheckin,
    checkoutDate: defaultCheckout,
    adults: 2,
    currency: 'EUR',
  });

  const [errors, setErrors] = useState<SearchErrors>({});

  const setCheckinDate = useCallback((date: Date | null) => {
    setForm((prev) => {
      // Auto-advance checkout if it's before new checkin
      const newCheckout =
        prev.checkoutDate && date && prev.checkoutDate <= date
          ? addDays(date, 1)
          : prev.checkoutDate;
      return { ...prev, checkinDate: date, checkoutDate: newCheckout };
    });
    setErrors((e) => ({ ...e, checkinDate: undefined }));
  }, []);

  const setCheckoutDate = useCallback((date: Date | null) => {
    setForm((prev) => ({ ...prev, checkoutDate: date }));
    setErrors((e) => ({ ...e, checkoutDate: undefined }));
  }, []);

  const setAdults = useCallback((n: number) => {
    setForm((prev) => ({ ...prev, adults: Math.max(1, Math.min(9, n)) }));
    setErrors((e) => ({ ...e, adults: undefined }));
  }, []);

  const validate = useCallback((): boolean => {
    const newErrors: SearchErrors = {};
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    if (!form.checkinDate) {
      newErrors.checkinDate = errorMessages.checkinPast;
    } else if (form.checkinDate < now) {
      newErrors.checkinDate = errorMessages.checkinPast;
    }

    if (!form.checkoutDate) {
      newErrors.checkoutDate = errorMessages.checkoutBeforeCheckin;
    } else if (form.checkinDate && form.checkoutDate <= form.checkinDate) {
      newErrors.checkoutDate = errorMessages.checkoutBeforeCheckin;
    }

    if (!form.adults || form.adults < 1) {
      newErrors.adults = errorMessages.noAdults;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [form, errorMessages]);

  const handleSearch = useCallback(() => {
    if (!validate()) return;

    const url = buildBookingUrl({
      layoutId: form.layoutId,
      checkin: toBookingExpertTimestamp(form.checkinDate!),
      checkout: toBookingExpertTimestamp(form.checkoutDate!),
      adults: form.adults,
      locale: form.locale,
      currency: form.currency,
    });

    // Use anchor-click instead of window.open to bypass popup blockers
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }, [form, validate]);

  return {
    form,
    errors,
    setCheckinDate,
    setCheckoutDate,
    setAdults,
    handleSearch,
  };
}
