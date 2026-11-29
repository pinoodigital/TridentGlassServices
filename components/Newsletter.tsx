'use client';

import { useState } from 'react';
import { Mail } from 'lucide-react';
import { site } from '@/lib/site';
import Reveal from './Reveal';

// Opens the visitor's email app with a subscribe request.
// Connect to your email marketing tool (e.g. Mailchimp) to collect sign-ups directly.
export default function Newsletter() {
  const [done, setDone] = useState(false);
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
            <p className="relative rounded-2xl bg-white p-5 text-navy/75">Your email app should have opened — press send to finish subscribing.</p>
          ) : (
            <form
              className="relative flex flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                const email = new FormData(e.currentTarget).get('email');
                window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Newsletter subscription')}&body=${encodeURIComponent(`Please add ${email} to the Trident Glass newsletter.`)}`;
                setDone(true);
              }}
            >
              <label htmlFor="news-email" className="sr-only">Email address</label>
              <input id="news-email" name="email" type="email" required placeholder="Your email address" className="min-w-0 flex-1 rounded-full border border-navy/10 bg-white px-5 py-3.5 text-navy outline-none placeholder:text-navy/35 focus:border-brand focus:ring-4 focus:ring-brand/15" />
              <button className="btn-primary">Subscribe</button>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}
