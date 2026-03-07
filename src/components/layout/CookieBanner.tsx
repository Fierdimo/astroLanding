/**
 * CookieBanner — GDPR-compliant cookie consent bar.
 *
 * - Renders only if user hasn't given consent yet (checks localStorage)
 * - "Accept all"  → saves 'accepted', fires GA4 init event
 * - "Essential only" → saves 'rejected', GA4 stays blocked
 * - Slides in from the bottom with a smooth transition
 */
import { useState, useEffect } from 'react';

const STORAGE_KEY = 'swadeshi_cookie_consent';

interface CookieBannerProps {
  text: string;
  accept: string;
  reject: string;
  policy: string;
  policyHref: string;
}

export default function CookieBanner({
  text,
  accept,
  reject,
  policy,
  policyHref,
}: CookieBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) setVisible(true);
  }, []);

  function handleAccept() {
    localStorage.setItem(STORAGE_KEY, 'accepted');
    setVisible(false);
    // Fire GA4 consent update if gtag is available
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
      });
    }
    // Also dispatch a custom event so other scripts can react
    window.dispatchEvent(new CustomEvent('cookie:accepted'));
  }

  function handleReject() {
    localStorage.setItem(STORAGE_KEY, 'rejected');
    setVisible(false);
    window.dispatchEvent(new CustomEvent('cookie:rejected'));
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
      className="fixed bottom-0 inset-x-0 z-[9999] animate-slide-up"
    >
      <div className="border-t border-brand-white/10 bg-brand-deep/95 backdrop-blur-md px-4 py-5 shadow-2xl sm:px-6 lg:px-8">
        <div className="container mx-auto flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Text */}
          <p className="text-sm text-brand-white/80 leading-relaxed max-w-2xl">
            {text}{' '}
            <a
              href={policyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 text-brand-accent hover:text-brand-white transition-colors"
            >
              {policy}
            </a>
          </p>

          {/* Buttons */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              onClick={handleReject}
              className="rounded-full border border-brand-white/20 px-5 py-2 text-xs font-medium uppercase tracking-widest text-brand-white/60 transition-colors hover:border-brand-white/40 hover:text-brand-white"
            >
              {reject}
            </button>
            <button
              onClick={handleAccept}
              className="rounded-full bg-brand-accent px-5 py-2 text-xs font-semibold uppercase tracking-widest text-brand-deep transition-opacity hover:opacity-90"
            >
              {accept}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
