/**
 * Converts a JS Date to a BookingExpert-compatible millisecond timestamp.
 * BookingExpert expects midnight CET (UTC+1 in winter, UTC+2 in summer).
 * The safest approach: use the local date components and produce midnight in
 * the Italian timezone, then return as ms since epoch.
 */
export function toBookingExpertTimestamp(date: Date): number {
  // Format: YYYY-MM-DDT00:00:00 in Europe/Rome, then get the UTC epoch ms
  const formatter = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Rome',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const [year, month, day] = formatter.format(date).split('-').map(Number);
  // Reconstruct midnight Rome time as UTC
  const romeOffset = getRomeOffsetMinutes(date);
  const utcMs =
    Date.UTC(year!, month! - 1, day!) - romeOffset * 60_000;
  // BookingExpert expects ms since epoch (midnight Europe/Rome)
  return utcMs;
}

/** Returns the UTC offset of Europe/Rome in minutes for a given date */
function getRomeOffsetMinutes(date: Date): number {
  const utcStr = date.toLocaleString('en-US', { timeZone: 'UTC' });
  const romeStr = date.toLocaleString('en-US', { timeZone: 'Europe/Rome' });
  const diff =
    (new Date(romeStr).getTime() - new Date(utcStr).getTime()) / 60_000;
  return diff;
}

/** Returns a Date set to today at midnight local time */
export function today(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Adds N days to a Date (returns a new Date) */
export function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

/** Formats a Date as a locale-aware short date string */
export function formatDate(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}
