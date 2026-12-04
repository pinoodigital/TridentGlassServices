'use client';

import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { services, site } from '@/lib/site';
import { sendEnquiry } from '@/lib/enquiry';
import Turnstile, { Honeypot, useBotCheck } from './Turnstile';

// Sends the quote request to the business inbox via /api/enquiry (protected by honeypot, timing and Turnstile).
// Falls back to the visitor's email app if email sending isn't configured.
export default function QuoteForm({ dark = false }: { dark?: boolean }) {
  const [sent, setSent] = useState<'sent' | 'mailto' | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const bot = useBotCheck();
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const { service, suburb } = (e as CustomEvent<{ service?: string; suburb?: string }>).detail ?? {};
      const f = formRef.current;
      if (!f) return;
      const sel = f.elements.namedItem('service') as HTMLSelectElement | null;
      const sub = f.elements.namedItem('suburb') as HTMLInputElement | null;
      if (sel && service) sel.value = service;
      if (sub && suburb) sub.value = suburb;
      setTimeout(() => (f.elements.namedItem('name') as HTMLInputElement | null)?.focus({ preventScroll: true }), 700);
    };
    window.addEventListener('tg:prefill', onPrefill);
    return () => window.removeEventListener('tg:prefill', onPrefill);
  }, []);
  const field = `w-full rounded-xl border px-3.5 py-2.5 text-[15px] outline-none transition focus:ring-4 ${
    dark
      ? 'border-white/15 bg-white/10 text-white placeholder:text-white/40 focus:border-brand focus:ring-brand/20'
      : 'border-navy/10 bg-white text-navy placeholder:text-navy/35 focus:border-brand focus:ring-brand/15'
  }`;
  const label = `mb-1.5 block text-[13px] font-semibold ${dark ? 'text-white/75' : 'text-navy/75'}`;
  const opt = `font-normal ${dark ? 'text-white/40' : 'text-navy/40'}`;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || !bot.ready) return;
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) ?? '').trim();
    const urgent = Boolean(f.get('urgent'));
    setBusy(true);
    setError('');
    const r = await sendEnquiry({
      subject: `${urgent ? 'URGENT – ' : ''}Quote request – ${g('service')}${g('suburb') ? ` (${g('suburb')})` : ''}`,
      fields: [
        ['Name', g('name')],
        ['Phone', g('phone')],
        ['Email', g('email')],
        ['Suburb', g('suburb')],
        ['Service', g('service')],
        ['Urgent', urgent ? 'Yes' : 'No'],
        ['Details', g('message')],
      ],
      replyTo: g('email'),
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
      <div className={`rounded-3xl p-10 text-center ${dark ? 'bg-white/10 text-white' : 'bg-sand text-navy'}`}>
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand" />
        <h3 className="mt-4 font-display text-2xl font-bold">{sent === 'sent' ? 'Thanks — request received' : 'Almost done'}</h3>
        <p className={`mt-2 ${dark ? 'text-white/70' : 'text-navy/65'}`}>
          {sent === 'sent' ? 'We’ll be in touch shortly, usually within 24 hours.' : 'Your email app should have opened with your details — just press send.'} Need us urgently? Call{' '}
          <a href={site.phoneHref} className="font-semibold text-brand">{site.phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="relative grid gap-x-3 gap-y-3.5 grid-cols-2">
      <Honeypot />
      <div>
        <label htmlFor="name" className={label}>Name</label>
        <input id="name" name="name" required autoComplete="name" placeholder="Your name" className={field} />
      </div>
      <div>
        <label htmlFor="phone" className={label}>Phone</label>
        <input id="phone" name="phone" required type="tel" inputMode="tel" autoComplete="tel" placeholder="04xx xxx xxx" className={field} />
      </div>
      <div>
        <label htmlFor="email" className={label}>Email <span className={opt}>(optional)</span></label>
        <input id="email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" className={field} />
      </div>
      <div>
        <label htmlFor="suburb" className={label}>Suburb</label>
        <input id="suburb" name="suburb" autoComplete="address-level2" placeholder="e.g. Parramatta" className={field} />
      </div>
      <div className="col-span-2">
        <label htmlFor="service" className={label}>What do you need?</label>
        <select id="service" name="service" className={`${field} cursor-pointer`} defaultValue="Glass Repairs">
          {services.map((s) => <option key={s.slug} className="text-navy">{s.name}</option>)}
          <option className="text-navy">Something else</option>
        </select>
      </div>
      <div className="col-span-2">
        <label htmlFor="message" className={label}>Details <span className={opt}>(optional)</span></label>
        <textarea id="message" name="message" rows={2} placeholder="Sizes, glass type, what happened…" className={`${field} min-h-[4.5rem] resize-y`} />
      </div>

      {/* urgent toggle */}
      <label className={`group flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition col-span-2 ${dark ? 'border-white/10 text-white/80 has-[:checked]:border-brand has-[:checked]:bg-brand/15' : 'border-navy/10 text-navy/75 has-[:checked]:border-brand has-[:checked]:bg-brand/10'}`}>
        <input type="checkbox" name="urgent" className="peer sr-only" />
        <span className={`relative h-5 w-9 shrink-0 rounded-full transition-colors peer-checked:bg-brand ${dark ? 'bg-white/20' : 'bg-navy/15'} after:absolute after:left-0.5 after:top-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-4`} />
        <span><span className="font-semibold">Urgent</span> — broken<span className="hidden sm:inline"> or unsafe</span> glass</span>
        <span className="ml-auto hidden text-xs font-semibold text-brand group-has-[:checked]:inline">We’ll call first</span>
      </label>

      <div className="empty:hidden col-span-2">
        <Turnstile onToken={bot.setToken} dark={dark} resetKey={bot.resetKey} />
      </div>
      {error && (
        <p role="alert" className="flex items-center gap-2 rounded-xl bg-red-500/10 px-3.5 py-2.5 text-sm font-medium text-red-500 col-span-2">
          <AlertCircle className="h-4 w-4 shrink-0" /> {error}
        </p>
      )}
      <button type="submit" disabled={busy || !bot.ready} className="btn-primary mt-1 !py-3.5 text-base disabled:cursor-wait disabled:opacity-70 col-span-2">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} {busy ? 'Sending…' : bot.ready ? 'Request my free quote' : 'Checking…'}
      </button>
      <p className={`flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs col-span-2 ${dark ? 'text-white/45' : 'text-navy/45'}`}>
        <span>✓ Free, no obligation</span>
        <span>✓ Reply within 24 hours</span>
        <span>✓ Emergencies: <a href={site.phoneHref} className="font-semibold text-brand hover:underline">{site.phone}</a></span>
      </p>
    </form>
  );
}
