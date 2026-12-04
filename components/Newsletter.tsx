'use client';

import { useState } from 'react';
import { Loader2, Mail } from 'lucide-react';
import { sendEnquiry } from '@/lib/enquiry';
import Reveal from './Reveal';
import Turnstile, { Honeypot, useBotCheck } from './Turnstile';

// Sends the sign-up to the business inbox via /api/enquiry (falls back to the email app if not configured).
export default function Newsletter() {
  const [done, setDone] = useState<'sent' | 'mailto' | 'error' | null>(null);
  const [busy, setBusy] = useState(false);
  const bot = useBotCheck();
  return (
    <section className="container pt-20 sm:pt-28">
      <Reveal>
        <div className="relative grid items-center gap-8 overflow-hidden rounded-[2rem] border border-navy/10 bg-sand p-6 sm:p-10 lg:grid-cols-2">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand/15 blur-2xl" />
          <div className="relative flex gap-5">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-navy text-white"><Mail className="h-6 w-6" /></span>
            <div>
              <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Stay updated</h2>
              <p className="mt-2 text-navy/65">Occasional glass care tips, seasonal maintenance reminders and service availability across Sydney and Perth.</p>
            </div>
          </div>
          {done ? (
            <p className="relative rounded-2xl bg-white p-5 text-navy/75">
              {done === 'sent' ? 'Thanks — you’re on the list.' : done === 'mailto' ? 'Your email app should have opened — press send to finish subscribing.' : 'Sorry, that didn’t work. Please try again later.'}
            </p>
          ) : (
            <form
              className="relative flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              onSubmit={async (e) => {
                e.preventDefault();
                if (busy || !bot.ready) return;
                const f = new FormData(e.currentTarget);
                const email = String(f.get('email') ?? '').trim();
                setBusy(true);
                const r = await sendEnquiry({
                  subject: 'Newsletter subscription',
                  fields: [['Email', email], ['Request', 'Please add this address to the Trident Glass newsletter.']],
                  replyTo: email,
                  token: bot.token,
                  hp: String(f.get('company_website') ?? ''),
                  openedAt: bot.openedAt,
                });
                setBusy(false);
                setDone(r.status);
              }}
            >
              <Honeypot />
              <label htmlFor="news-email" className="sr-only">Email address</label>
              <input id="news-email" name="email" type="email" required placeholder="Your email address" className="min-w-0 flex-1 rounded-full border border-navy/10 bg-white px-5 py-3.5 text-navy outline-none placeholder:text-navy/35 focus:border-brand focus:ring-4 focus:ring-brand/15" />
              <button disabled={busy || !bot.ready} className="btn-primary disabled:opacity-70">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Subscribe'}</button>
              <div className="w-full">
                <Turnstile onToken={bot.setToken} resetKey={bot.resetKey} />
              </div>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}
