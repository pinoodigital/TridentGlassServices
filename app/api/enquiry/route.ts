import { NextResponse } from 'next/server';
import { site } from '@/lib/site';

// Receives website enquiries and emails them to the business.
//
// Vercel → Settings → Environment Variables:
//   RESEND_API_KEY                   (resend.com → API Keys)                — required to send
//   NEXT_PUBLIC_TURNSTILE_SITE_KEY   (Cloudflare → Turnstile → Site key)    — shows the bot check
//   TURNSTILE_SECRET_KEY             (Cloudflare → Turnstile → Secret key)  — verifies it
//   ENQUIRY_TO     optional, default info@ address from lib/site.ts
//   ENQUIRY_FROM   optional, e.g. "Trident Website <website@tridentglassservices.com.au>" once the domain is verified in Resend
//
// Spam protection: hidden honeypot field, minimum fill time, Turnstile check, per-IP rate limit, size limits.
// Without RESEND_API_KEY the endpoint answers 503 and the forms fall back to opening the visitor's email app.

export const runtime = 'nodejs';

type Body = {
  subject?: string;
  fields?: [string, string][];
  replyTo?: string;
  token?: string;
  hp?: string; // honeypot — must be empty
  t?: number; // ms the form was open
};

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const clean = (s: unknown, max: number) => String(s ?? '').replace(/\r/g, '').slice(0, max).trim();

export async function POST(req: Request) {
  let b: Body;
  try {
    b = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 });
  }

  // Bots: pretend success so they don't retry.
  if (b.hp) return NextResponse.json({ ok: true });
  if (typeof b.t === 'number' && b.t < 2500) return NextResponse.json({ ok: true });

  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) return NextResponse.json({ ok: false, error: 'Too many requests — please call us instead.' }, { status: 429 });

  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (secret) {
    if (!b.token) return NextResponse.json({ ok: false, error: 'Please complete the security check.' }, { status: 400 });
    const v = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: b.token, remoteip: ip }),
    }).then((r) => r.json() as Promise<{ success: boolean }>).catch(() => ({ success: false }));
    if (!v.success) return NextResponse.json({ ok: false, error: 'Security check failed — please try again.' }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return NextResponse.json({ ok: false, code: 'not_configured' }, { status: 503 });

  const subject = clean(b.subject, 140) || 'Website enquiry';
  const fields = (Array.isArray(b.fields) ? b.fields : []).slice(0, 20).map(([k, v]) => [clean(k, 60), clean(v, 4000)] as const).filter(([k]) => k);
  if (!fields.some(([, v]) => v)) return NextResponse.json({ ok: false, error: 'The form is empty.' }, { status: 400 });
  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.replyTo ?? '') ? b.replyTo : undefined;

  const text = fields.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\n— Sent from ${site.url}`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#001736">
<h2 style="margin:0 0 12px;color:#FC6E08">${esc(subject)}</h2>
<table cellpadding="8" style="border-collapse:collapse">${fields
    .map(([k, v]) => `<tr><td style="background:#F6F4F0;font-weight:bold;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v) || '—'}</td></tr>`)
    .join('')}</table>
<p style="color:#888;font-size:12px;margin-top:16px">Sent from the website contact form. Reply to this email to answer the customer${replyTo ? '' : ' (no email given — call them)'}.</p></div>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM?.trim() || 'Trident Website <onboarding@resend.dev>',
      to: (process.env.ENQUIRY_TO?.trim() || site.email).split(',').map((x) => x.trim()),
      reply_to: replyTo,
      subject,
      text,
      html,
    }),
  }).catch((e: Error) => {
    console.error('[enquiry] resend unreachable', e.message);
    return null;
  });
  if (!res || !res.ok) {
    if (res) console.error('[enquiry] resend', res.status, await res.text().catch(() => ''));
    return NextResponse.json({ ok: false, error: 'We couldn’t send that just now — please call us.' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
