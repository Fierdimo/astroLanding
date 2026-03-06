/**
 * POST /api/newsletter
 *
 * Subscribes an email address to the Swadeshi newsletter via Brevo (Sendinblue) API.
 * Requires env var: BREVO_API_KEY
 *
 * export const prerender = false  ← serverless function on Vercel
 */
export const prerender = false;

import type { APIRoute } from 'astro';

const BREVO_API_KEY = import.meta.env.BREVO_API_KEY as string | undefined;
const BREVO_LIST_ID = Number(import.meta.env.BREVO_LIST_ID ?? 2);  // default list id

/** Very simple email validation */
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export const POST: APIRoute = async ({ request }) => {
  // ── Parse body ──────────────────────────────────────────────────────
  let email: string;
  try {
    const body = await request.json() as { email?: string };
    email = (body.email ?? '').trim();
  } catch {
    return new Response(
      JSON.stringify({ message: 'Invalid JSON body' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  if (!isValidEmail(email)) {
    return new Response(
      JSON.stringify({ message: 'Invalid email address' }),
      { status: 422, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // ── If no API key is configured, return success (dev/staging) ───────
  if (!BREVO_API_KEY) {
    console.warn('[newsletter] BREVO_API_KEY not set — request accepted without forwarding');
    return new Response(
      JSON.stringify({ ok: true }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // ── Call Brevo Contacts API ──────────────────────────────────────────
  try {
    const res = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        'api-key': BREVO_API_KEY,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        email,
        listIds: [BREVO_LIST_ID],
        updateEnabled: true,   // update contact if already exists
      }),
    });

    if (res.ok || res.status === 204) {
      return new Response(
        JSON.stringify({ ok: true }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const error = await res.json().catch(() => ({})) as { message?: string };
    console.error('[newsletter] Brevo error:', error);
    return new Response(
      JSON.stringify({ message: error.message ?? 'Subscription failed' }),
      { status: 502, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('[newsletter] Network error:', err);
    return new Response(
      JSON.stringify({ message: 'Service unavailable' }),
      { status: 503, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

/** Reject non-POST methods */
export const GET: APIRoute = () =>
  new Response(null, { status: 405, headers: { Allow: 'POST' } });
