import type { APIRoute } from 'astro';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json() as {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
      locale?: string;
    };

    const { name, email, subject, message, locale = 'it' } = body;

    // Basic server-side validation
    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const apiKey = import.meta.env.BREVO_API_KEY;
    const toEmail = import.meta.env.CONTACT_EMAIL ?? 'info@swadeshi.it';

    // Subject labels per locale
    const subjectLabels: Record<string, Record<string, string>> = {
      reservation: { it: 'Informazioni su una prenotazione', en: 'Booking enquiry', de: 'Buchungsanfrage', fr: 'Renseignement sur une réservation', es: 'Consulta sobre una reserva' },
      group:       { it: 'Prenotazione gruppi',             en: 'Group booking',    de: 'Gruppenbuchung',  fr: 'Réservation de groupe',            es: 'Reserva de grupos' },
      events:      { it: 'Congressi ed eventi',             en: 'Congresses & events', de: 'Kongresse & Veranstaltungen', fr: 'Congrès et événements', es: 'Congresos y eventos' },
      careers:     { it: 'Candidatura spontanea',           en: 'Spontaneous application', de: 'Initiativbewerbung', fr: 'Candidature spontanée', es: 'Candidatura espontánea' },
      other:       { it: 'Altro',                           en: 'Other',            de: 'Sonstiges',       fr: 'Autre',                            es: 'Otro' },
    };
    const subjectLabel = subjectLabels[subject]?.[locale] ?? subject;

    // If no Brevo key, just log + return success (dev mode fallback)
    if (!apiKey) {
      console.log('[Contact API - dev mode]', { name, email, subject: subjectLabel, message });
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Send via Brevo transactional email API
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': apiKey,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        sender: { name: 'Swadeshi Hotels Website', email: 'noreply@swadeshi.it' },
        to: [{ email: toEmail, name: 'Swadeshi Hotels' }],
        replyTo: { email, name },
        subject: `[Contact] ${subjectLabel} — ${name}`,
        htmlContent: `
          <h2 style="font-family:Georgia,serif;color:#1a3a2e;">Nuovo messaggio dal sito</h2>
          <table style="border-collapse:collapse;width:100%;font-family:system-ui,sans-serif;font-size:14px;">
            <tr><td style="padding:8px 12px;background:#f5f0e8;font-weight:600;width:140px;">Nome</td><td style="padding:8px 12px;">${name}</td></tr>
            <tr><td style="padding:8px 12px;background:#f5f0e8;font-weight:600;">Email</td><td style="padding:8px 12px;"><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding:8px 12px;background:#f5f0e8;font-weight:600;">Oggetto</td><td style="padding:8px 12px;">${subjectLabel}</td></tr>
            <tr><td style="padding:8px 12px;background:#f5f0e8;font-weight:600;">Messaggio</td><td style="padding:8px 12px;white-space:pre-wrap;">${message}</td></tr>
            <tr><td style="padding:8px 12px;background:#f5f0e8;font-weight:600;">Lingua</td><td style="padding:8px 12px;">${locale.toUpperCase()}</td></tr>
          </table>
          <hr style="margin:24px 0;border:none;border-top:1px solid #e5e7eb;" />
          <p style="font-size:12px;color:#9ca3af;">Inviato da <a href="https://www.swadeshi.it">www.swadeshi.it</a></p>
        `,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error('[Contact API] Brevo error:', errText);
      return new Response(JSON.stringify({ error: 'Email delivery failed' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('[Contact API] Unexpected error:', err);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
