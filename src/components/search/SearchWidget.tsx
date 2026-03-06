import { cn } from '@/lib/utils/cn';
import { useSearchWidget } from './useSearchWidget';
import type { SearchWidgetProps } from './SearchWidget.types';

/** Minimal date-input for checkin / checkout using native <input type="date"> */
function DateInput({
  label,
  value,
  onChange,
  min,
  error,
  id,
}: {
  label: string;
  value: Date | null;
  onChange: (d: Date | null) => void;
  min?: Date;
  error?: string;
  id: string;
}) {
  const toISO = (d: Date | null) => (d ? d.toISOString().split('T')[0] : '');

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs font-medium uppercase tracking-widest text-brand-white/60">
        {label}
      </label>
      <input
        id={id}
        type="date"
        value={toISO(value)}
        min={toISO(min ?? new Date())}
        onChange={(e) => {
          const d = e.target.value ? new Date(e.target.value + 'T00:00:00') : null;
          onChange(d);
        }}
        className={cn(
          'w-full rounded-lg border bg-transparent px-3 py-2.5 text-sm text-brand-white outline-none transition-colors',
          'focus:border-brand-accent',
          error ? 'border-red-400' : 'border-brand-white/20',
          '[color-scheme:dark]',
        )}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

/** Adults stepper */
function AdultsStepper({
  value,
  onChange,
  label,
  error,
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium uppercase tracking-widest text-brand-white/60">
        {label}
      </label>
      <div
        className={cn(
          'flex items-center rounded-lg border px-3 py-2',
          error ? 'border-red-400' : 'border-brand-white/20',
        )}
      >
        <button
          type="button"
          onClick={() => onChange(value - 1)}
          disabled={value <= 1}
          aria-label="Riduci ospiti"
          className="flex h-7 w-7 items-center justify-center rounded-full text-brand-white/60 transition-colors hover:bg-brand-white/10 hover:text-brand-white disabled:opacity-30"
        >
          <svg width="14" height="2" fill="currentColor" viewBox="0 0 14 2">
            <rect width="14" height="2" rx="1" />
          </svg>
        </button>
        <span className="flex-1 text-center text-sm font-medium text-brand-white" aria-live="polite">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(value + 1)}
          disabled={value >= 9}
          aria-label="Aumenta ospiti"
          className="flex h-7 w-7 items-center justify-center rounded-full text-brand-white/60 transition-colors hover:bg-brand-white/10 hover:text-brand-white disabled:opacity-30"
        >
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 14 14">
            <rect x="6" width="2" height="14" rx="1" />
            <rect y="6" width="14" height="2" rx="1" />
          </svg>
        </button>
      </div>
      {error && <p role="alert" className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

/**
 * SearchWidget — BookingExpert date+guest search form.
 *
 * Used as a React island (`client:load`) embedded in the Hero and/or
 * inline on hotel/offers pages.
 *
 * @example (Astro)
 * <SearchWidget client:load locale={locale} layoutId={13833} labels={labels} />
 */
export default function SearchWidget({
  locale,
  variant = 'hero',
  layoutId,
  labels,
}: SearchWidgetProps) {
  const { form, errors, setCheckinDate, setCheckoutDate, setAdults, handleSearch } =
    useSearchWidget({
      locale,
      layoutId,
      errorMessages: {
        checkoutBeforeCheckin: labels.errorCheckout,
        checkinPast: labels.errorCheckin,
        noAdults: labels.errorNoAdults,
      },
    });

  const isBar = variant === 'bar';

  return (
    <div
      role="search"
      aria-label={labels.title}
      className={cn(
        'rounded-2xl border border-brand-white/15 bg-brand-deep/70 backdrop-blur-md',
        variant === 'hero' && 'w-full max-w-2xl p-6 shadow-2xl',
        variant === 'inline' && 'w-full p-5 shadow-lg',
        variant === 'bar' && 'w-full p-4',
      )}
    >
      {/* Title (hidden in bar mode) */}
      {!isBar && (
        <h2 className="mb-5 text-base font-semibold tracking-wide text-brand-white">
          {labels.title}
        </h2>
      )}

      {/* Fields */}
      <div
        className={cn(
          'grid gap-4',
          isBar ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2',
        )}
      >
        <DateInput
          id="sw-checkin"
          label={labels.checkin}
          value={form.checkinDate}
          onChange={setCheckinDate}
          min={new Date()}
          error={errors.checkinDate}
        />
        <DateInput
          id="sw-checkout"
          label={labels.checkout}
          value={form.checkoutDate}
          onChange={setCheckoutDate}
          min={form.checkinDate ?? new Date()}
          error={errors.checkoutDate}
        />
        <AdultsStepper
          label={labels.adults}
          value={form.adults}
          onChange={setAdults}
          error={errors.adults}
        />

        {/* CTA */}
        <div className={cn('flex flex-col justify-end', !isBar && 'sm:col-span-2 md:col-span-1')}>
          <button
            type="button"
            onClick={handleSearch}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-accent px-6 py-3 text-sm font-semibold uppercase tracking-widest text-brand-deep transition-all duration-200 hover:opacity-90 hover:shadow-lg hover:shadow-brand-accent/30 active:scale-[0.98]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            {labels.search}
          </button>
        </div>
      </div>
    </div>
  );
}
