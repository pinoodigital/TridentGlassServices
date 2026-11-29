'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { services, site } from '@/lib/site';

// The form opens the visitor's email app with the details pre-filled.
// To receive submissions directly, connect it to a form service or an API route.
export default function QuoteForm({ dark = false }: { dark?: boolean }) {
  const [sent, setSent] = useState(false);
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
  const field = `w-full rounded-2xl border px-4 py-3.5 text-[15px] outline-none transition focus:ring-4 ${
    dark
      ? 'border-white/15 bg-white/10 text-white placeholder:text-white/40 focus:border-brand focus:ring-brand/20'
      : 'border-navy/10 bg-white text-navy placeholder:text-navy/35 focus:border-brand focus:ring-brand/15'
  }`;
  const label = `mb-2 block text-sm font-semibold ${dark ? 'text-white/80' : 'text-navy/80'}`;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Name: ${f.get('name')}`,
      `Phone: ${f.get('phone')}`,
      `Email: ${f.get('email')}`,
      `Suburb: ${f.get('suburb')}`,
      `Service: ${f.get('service')}`,
      `Urgent: ${f.get('urgent') ? 'Yes' : 'No'}`,
      '',
      `${f.get('message')}`,
    ].join('\n');
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Quote request – ' + f.get('service'))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className={`rounded-3xl p-10 text-center ${dark ? 'bg-white/10 text-white' : 'bg-sand text-navy'}`}>
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand" />
        <h3 className="mt-4 font-display text-2xl font-bold">Almost done</h3>
        <p className={`mt-2 ${dark ? 'text-white/70' : 'text-navy/65'}`}>
          Your email app should have opened with your details — just press send. Need us urgently? Call{' '}
          <a href={site.phoneHref} className="font-semibold text-brand">{site.phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={label}>Name</label>
        <input id="name" name="name" required autoComplete="name" placeholder="Your name" className={field} />
      </div>
      <div>
        <label htmlFor="phone" className={label}>Phone</label>
        <input id="phone" name="phone" required type="tel" autoComplete="tel" placeholder="04xx xxx xxx" className={field} />
      </div>
      <div>
        <label htmlFor="email" className={label}>Email</label>
        <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className={field} />
      </div>
      <div>
        <label htmlFor="suburb" className={label}>Suburb</label>
        <input id="suburb" name="suburb" placeholder="e.g. Parramatta" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="service" className={label}>What do you need?</label>
        <select id="service" name="service" className={field} defaultValue="Glass Repairs">
          {services.map((s) => <option key={s.slug} className="text-navy">{s.name}</option>)}
          <option className="text-navy">Something else</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>Details</label>
        <textarea id="message" name="message" rows={4} placeholder="Tell us about the job — sizes, glass type, what happened…" className={field} />
      </div>
      <label className={`flex cursor-pointer items-center gap-3 text-sm sm:col-span-2 ${dark ? 'text-white/80' : 'text-navy/75'}`}>
        <input type="checkbox" name="urgent" className="h-5 w-5 rounded accent-brand" /> This is urgent (broken or unsafe glass)
      </label>
      <button type="submit" className="btn-primary !py-4 text-base sm:col-span-2">
        <Send className="h-4 w-4" /> Request my free quote
      </button>
      <p className={`text-center text-xs sm:col-span-2 ${dark ? 'text-white/45' : 'text-navy/45'}`}>We usually respond within 24 hours. For emergencies call {site.phone}.</p>
    </form>
  );
}
