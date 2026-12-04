import { site } from './site';

export type EnquiryResult = { status: 'sent' } | { status: 'mailto' } | { status: 'error'; message: string };

// Sends an enquiry through /api/enquiry. If email sending isn't set up yet, falls back to the visitor's email app.
export async function sendEnquiry(opts: { subject: string; fields: [string, string][]; replyTo?: string; token?: string; hp?: string; openedAt: number }): Promise<EnquiryResult> {
  try {
    const res = await fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject: opts.subject, fields: opts.fields, replyTo: opts.replyTo, token: opts.token, hp: opts.hp, t: Date.now() - opts.openedAt }),
    });
    const j = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; error?: string };
    if (j.ok) return { status: 'sent' };
    if (j.code !== 'not_configured') return { status: 'error', message: j.error || 'Something went wrong — please call us.' };
  } catch {
    // network problem → fall back below
  }
  const body = opts.fields.map(([k, v]) => `${k}: ${v}`).join('\n');
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(opts.subject)}&body=${encodeURIComponent(body)}`;
  return { status: 'mailto' };
}
