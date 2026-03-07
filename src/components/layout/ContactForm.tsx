'use client';

import { useState, useEffect } from 'react';

interface Labels {
  name: string;
  email: string;
  subject: string;
  subjects: Record<string, string>;
  message: string;
  send: string;
  success: string;
  successMsg: string;
  errorMsg: string;
  required: string;
}

interface Props {
  labels: Labels;
  locale: string;
}

export default function ContactForm({ labels, locale }: Props) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [selectedSubject, setSelectedSubject] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const subj = params.get('subject') ?? '';
    if (subj && labels.subjects[subj]) setSelectedSubject(subj);
  }, [labels.subjects]);

  function validate(data: FormData) {
    const e: Record<string, string> = {};
    if (!String(data.get('name') ?? '').trim()) e.name = labels.required;
    if (!String(data.get('email') ?? '').trim()) e.email = labels.required;
    if (!String(data.get('subject') ?? '').trim()) e.subject = labels.required;
    if (!String(data.get('message') ?? '').trim()) e.message = labels.required;
    return e;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const errs = validate(data);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name:    data.get('name'),
          email:   data.get('email'),
          subject: data.get('subject'),
          message: data.get('message'),
          locale,
        }),
      });
      setStatus(res.ok ? 'success' : 'error');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-brand-accent/30 bg-brand-sand/60 px-8 py-14 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-accent/20 text-3xl">✦</span>
        <p className="font-display text-2xl font-light text-brand-deep">{labels.success}</p>
        <p className="text-sm text-brand-deep/60">{labels.successMsg}</p>
      </div>
    );
  }

  const inputClass = (field: string) =>
    `w-full rounded-xl border px-4 py-3 text-sm text-brand-deep placeholder-brand-deep/30 bg-brand-white outline-none transition-colors focus:border-brand-accent focus:ring-1 focus:ring-brand-accent ${errors[field] ? 'border-red-400' : 'border-brand-sand'}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {/* Name */}
      <div>
        <label htmlFor="cf-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-brand-deep/60">
          {labels.name}
        </label>
        <input id="cf-name" name="name" type="text" autoComplete="name" className={inputClass('name')} placeholder={labels.name} />
        {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="cf-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-brand-deep/60">
          {labels.email}
        </label>
        <input id="cf-email" name="email" type="email" autoComplete="email" className={inputClass('email')} placeholder="email@esempio.it" />
        {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="cf-subject" className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-brand-deep/60">
          {labels.subject}
        </label>
        <select id="cf-subject" name="subject" value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)} className={inputClass('subject')}>
          <option value="" disabled>{labels.subject}</option>
          {Object.entries(labels.subjects).map(([key, val]) => (
            <option key={key} value={key}>{val}</option>
          ))}
        </select>
        {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject}</p>}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="cf-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-brand-deep/60">
          {labels.message}
        </label>
        <textarea id="cf-message" name="message" rows={5} className={`${inputClass('message')} resize-none`} placeholder={labels.message} />
        {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
      </div>

      {/* Error banner */}
      {status === 'error' && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{labels.errorMsg}</p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-accent px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-brand-deep transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {status === 'loading' ? (
          <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d="M1 7h12M7 1l6 6-6 6"/>
          </svg>
        )}
        {labels.send}
      </button>
    </form>
  );
}
