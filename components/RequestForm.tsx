'use client';

import { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { site } from '@/lib/site';
import { sendEnquiry } from '@/lib/enquiry';
import Turnstile, { Honeypot, useBotCheck } from './Turnstile';

type Field =
  | { name: string; label: string; type?: 'text' | 'email' | 'tel' | 'date'; required?: boolean; placeholder?: string; full?: boolean; autoComplete?: string }
  | { name: string; label: string; type: 'select'; options: string[]; full?: boolean }
  | { name: string; label: string; type: 'textarea'; placeholder?: string };

// Sends to the business inbox via /api/enquiry (honeypot, timing and Turnstile protected);
// falls back to the visitor's email app if email sending isn't configured.
export default function RequestForm({ id, subject, fields, submitLabel, note }: { id: string; subject: string; fields: Field[]; submitLabel: string; note?: string }) {
  const [sent, setSent] = useState<'sent' | 'mailto' | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const bot = useBotCheck();
  const input = 'w-full rounded-2xl border border-navy/10 bg-white px-4 py-3.5 text-[15px] text-navy outline-none transition placeholder:text-navy/35 focus:border-brand focus:ring-4 focus:ring-brand/15';
  const label = 'mb-2 block text-sm font-semibold text-navy/80';

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || !bot.ready) return;
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) ?? '').trim();
    const first = g(fields[0].name);
    setBusy(true);
    setError('');
    const r = await sendEnquiry({
      subject: `${subject}${first ? ' – ' + first : ''}`,
      fields: fields.map((x) => [x.label, g(x.name)] as [string, string]),
      replyTo: fields.filter((x) => 'type' in x && x.type === 'email').map((x) => g(x.name))[0],
      token: bot.token,
      hp: g('company_website'),
      openedAt: bot.openedAt,
    });
    setBusy(false);
    if (r.status === 'error') {
      setError(r.message);
      bot.reset();
    } else setSent(r.status);
  }

  if (sent) {
    return (
      <div className="rounded-3xl bg-sand p-10 text-center text-navy">
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand" />
        <h3 className="mt-4 font-display text-2xl font-bold">{sent === 'sent' ? 'Thanks — we’ve got it' : 'Almost done'}</h3>
        <p className="mt-2 text-navy/65">
          {sent === 'sent' ? 'We’ll be in touch shortly, usually within 24 hours.' : 'Your email app should have opened with your details — just press send.'} You can also call <a href={site.phoneHref} className="font-semibold text-brand">{site.phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative grid gap-4 sm:grid-cols-2">
      <Honeypot />
      {fields.map((x) => {
        const fid = `${id}-${x.name}`;
        if (x.type === 'textarea')
          return (
            <div key={x.name} className="sm:col-span-2">
              <label htmlFor={fid} className={label}>{x.label}</label>
              <textarea id={fid} name={x.name} rows={4} placeholder={x.placeholder} className={input} />
            </div>
          );
        if (x.type === 'select')
          return (
            <div key={x.name} className={x.full ? 'sm:col-span-2' : ''}>
              <label htmlFor={fid} className={label}>{x.label}</label>
              <select id={fid} name={x.name} className={input} defaultValue={x.options[0]}>
                {x.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
          );
        return (
          <div key={x.name} className={x.full ? 'sm:col-span-2' : ''}>
            <label htmlFor={fid} className={label}>{x.label}</label>
            <input id={fid} name={x.name} type={x.type ?? 'text'} required={x.required} placeholder={x.placeholder} autoComplete={x.autoComplete} className={input} />
          </div>
        );
      })}
      <div className="sm:col-span-2">
        <Turnstile onToken={bot.setToken} resetKey={bot.resetKey} />
      </div>
      {error && (
        <p role="alert" className="flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600 sm:col-span-2">
          <AlertCircle className="h-4 w-4 shrink-0" /> {error}
        </p>
      )}
      <button type="submit" disabled={busy || !bot.ready} className="btn-primary !py-4 text-base disabled:cursor-wait disabled:opacity-70 sm:col-span-2">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} {busy ? 'Sending…' : bot.ready ? submitLabel : 'Checking…'}
      </button>
      {note && <p className="text-center text-xs text-navy/45 sm:col-span-2">{note}</p>}
    </form>
  );
}
