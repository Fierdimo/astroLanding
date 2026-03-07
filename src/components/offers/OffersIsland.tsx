/**
 * OffersIsland — React island for the Offers section page.
 *
 * Fetches `/api/offers.json` on mount (client-side) and renders
 * a responsive grid of offer cards with skeleton loading states.
 *
 * Props carry all locale-specific labels so the component is fully translated.
 */
'use client';

import { useState, useEffect } from 'react';
import type { Offer } from '@/types/offer';

interface Labels {
  noOffers: string;
  minStay: string;    // '{nights} notti minimo'
  validUntil: string; // 'Valida fino al {date}'
  bookNow: string;
  from: string;
  perNight: string;
  loading: string;
  filterAll: string;  // 'Tutte le offerte'
}

interface Props {
  labels: Labels;
  locale?: string;
}

// ── Skeleton card ──────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl overflow-hidden border border-brand-sand bg-brand-white">
      <div className="h-48 bg-brand-sand/60" />
      <div className="p-5 flex flex-col gap-3">
        <div className="h-3 w-24 rounded bg-brand-sand" />
        <div className="h-5 w-3/4 rounded bg-brand-sand" />
        <div className="h-4 w-full rounded bg-brand-sand/50" />
        <div className="h-4 w-5/6 rounded bg-brand-sand/50" />
        <div className="mt-2 flex items-center justify-between">
          <div className="h-7 w-20 rounded bg-brand-sand" />
          <div className="h-9 w-24 rounded-full bg-brand-sand" />
        </div>
      </div>
    </div>
  );
}

// ── Offer card ─────────────────────────────────────────────────────────────
function OfferCard({ offer, labels }: { offer: Offer; labels: Labels }) {
  function formatDate(iso: string): string {
    try {
      return new Date(iso).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch {
      return iso;
    }
  }

  const hasImage = Boolean(offer.coverImage);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-brand-sand bg-brand-white shadow-sm transition-shadow hover:shadow-md">
      {/* Cover image / gradient fallback */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-brand-primary to-brand-deep shrink-0">
        {hasImage && (
          <img
            src={offer.coverImage!}
            alt={offer.name}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            width="400"
            height="192"
            loading="lazy"
            decoding="async"
          />
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/60 to-transparent" />
        {/* Hotel badge */}
        <div className="absolute bottom-3 left-4">
          <span className="rounded-full bg-brand-accent/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-brand-deep">
            {offer.hotelName}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-lg font-medium leading-snug text-brand-deep">
          {offer.name}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-brand-deep/60">
          {offer.description}
        </p>

        {/* Meta row */}
        <div className="flex flex-wrap gap-3 text-xs text-brand-deep/50">
          {offer.minLOS > 1 && (
            <span>
              {labels.minStay.replace('{nights}', String(offer.minLOS))}
            </span>
          )}
          {offer.validTo && (
            <span>
              {labels.validUntil.replace('{date}', formatDate(offer.validTo))}
            </span>
          )}
        </div>

        {/* Price + CTA */}
        <div className="mt-auto flex items-end justify-between pt-2">
          <div>
            <span className="text-xs text-brand-deep/50">{labels.from} </span>
            <span className="font-display text-2xl font-light text-brand-primary">
              €{offer.price.perNight}
            </span>
            <span className="text-xs text-brand-deep/50"> / {labels.perNight}</span>
          </div>
          <a
            href={offer.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-full bg-brand-accent px-5 py-2 text-xs font-semibold uppercase tracking-widest text-brand-deep transition-opacity hover:opacity-80"
            aria-label={`${labels.bookNow} — ${offer.name}`}
          >
            {labels.bookNow}
          </a>
        </div>
      </div>
    </article>
  );
}

// ── Main island ─────────────────────────────────────────────────────────────
export default function OffersIsland({ labels, locale = 'it' }: Props) {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [status, setStatus] = useState<'loading' | 'done' | 'error'>('loading');
  const [activeHotel, setActiveHotel] = useState<string>('all');

  useEffect(() => {
    fetch(`/api/offers.json?locale=${locale}`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<Offer[]>;
      })
      .then((data) => {
        setOffers(data);
        setStatus('done');
      })
      .catch(() => setStatus('error'));
  }, []);

  // Build unique hotel list for filters
  const hotelNames: string[] = Array.from(new Set(offers.map((o) => o.hotelName)));
  const filtered = activeHotel === 'all' ? offers : offers.filter((o) => o.hotelName === activeHotel);

  // ── Loading state ──────────────────────────────────────────────────────────
  if (status === 'loading') {
    return (
      <div>
        <p className="sr-only">{labels.loading}</p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    );
  }

  // ── Error / empty state ───────────────────────────────────────────────────
  if (status === 'error' || offers.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <span className="text-4xl" aria-hidden="true">✦</span>
        <p className="font-display text-lg font-light text-brand-deep/50">{labels.noOffers}</p>
      </div>
    );
  }

  // ── Offers grid ────────────────────────────────────────────────────────────
  return (
    <div>
      {/* Hotel filters */}
      {hotelNames.length > 1 && (
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter by hotel"
        >
          <button
            onClick={() => setActiveHotel('all')}
            className={[
              'rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest transition-colors',
              activeHotel === 'all'
                ? 'border-brand-accent bg-brand-accent text-brand-deep'
                : 'border-brand-sand bg-transparent text-brand-deep/60 hover:border-brand-accent/60',
            ].join(' ')}
          >
            {labels.filterAll}
          </button>
          {hotelNames.map((name) => (
            <button
              key={name}
              onClick={() => setActiveHotel(name)}
              className={[
                'rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest transition-colors',
                activeHotel === name
                  ? 'border-brand-accent bg-brand-accent text-brand-deep'
                  : 'border-brand-sand bg-transparent text-brand-deep/60 hover:border-brand-accent/60',
              ].join(' ')}
            >
              {name}
            </button>
          ))}
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((offer) => (
          <OfferCard key={offer.id} offer={offer} labels={labels} />
        ))}
      </div>
    </div>
  );
}
