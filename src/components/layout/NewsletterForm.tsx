/**
 * NewsletterForm — React island for the Footer newsletter section.
 *
 * Submits to POST /api/newsletter and shows inline success / error feedback.
 * Uses `prerender = false` API endpoint which connects to Brevo (or any email provider).
 */
'use client';

import { useState, useRef } from 'react';

interface Props {
  placeholder: string;
  cta: string;
  successMsg: string;
  errorMsg: string;
}

export default function NewsletterForm({ placeholder, cta, successMsg, errorMsg }: Props) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = inputRef.current?.value.trim() ?? '';
    if (!email) return;

    setStatus('loading');
    setServerError('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setStatus('success');
        if (inputRef.current) inputRef.current.value = '';
      } else {
        const data = await res.json().catch(() => ({}));
        setServerError((data as { message?: string }).message ?? errorMsg);
        setStatus('error');
      }
    } catch {
      setStatus('error');
      setServerError(errorMsg);
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex items-center gap-2 rounded-lg border border-brand-accent/30 bg-brand-accent/10 px-4 py-3 text-sm text-brand-accent"
      >
        {/* Checkmark icon */}
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M13 3L6.5 10 3 6.5" />
        </svg>
        {successMsg}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3"
      aria-label="Newsletter signup"
      noValidate
    >
      <label className="sr-only" htmlFor="newsletter-email">
        Email
      </label>
      <input
        ref={inputRef}
        id="newsletter-email"
        type="email"
        name="email"
        required
        autoComplete="email"
        placeholder={placeholder}
        disabled={status === 'loading'}
        className="w-full rounded-lg border border-brand-white/15 bg-brand-white/5 px-4 py-2.5 text-sm text-brand-white placeholder:text-brand-white/30 focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-accent disabled:opacity-60"
      />

      {status === 'error' && (
        <p role="alert" aria-live="assertive" className="text-xs text-red-400">
          {serverError || errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="rounded-lg bg-brand-accent px-4 py-2.5 text-sm font-semibold text-brand-deep transition-opacity hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? (
          <span className="flex items-center justify-center gap-2">
            {/* Spinner */}
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
              <path d="M12 2a10 10 0 0 1 10 10" />
            </svg>
            {cta}
          </span>
        ) : cta}
      </button>
    </form>
  );
}
