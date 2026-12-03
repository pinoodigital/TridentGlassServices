'use client';

import dynamic from 'next/dynamic';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Clock, MapPin, Phone, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { locationHref, locations, site } from '@/lib/site';
import Reveal from './Reveal';

const MapView = dynamic(() => import('./MapView'), {
  ssr: false,
  loading: () => <div className="grid h-full w-full place-items-center bg-[#EAE6DF] text-sm text-navy/50">Loading map…</div>,
});

type Tab = 'All' | 'Sydney' | 'Perth';

export default function LocationsSection() {
  const [tab, setTab] = useState<Tab>('Sydney');
  const [q, setQ] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  const inTab = useMemo(() => (tab === 'All' ? locations : locations.filter((l) => l.city === tab)), [tab]);
  const shown = useMemo(() => inTab.filter((l) => l.name.toLowerCase().includes(q.trim().toLowerCase())), [inTab, q]);
  const counts = { All: locations.length, Sydney: locations.filter((l) => l.city === 'Sydney').length, Perth: locations.filter((l) => l.city === 'Perth').length };
  const sel = locations.find((l) => l.name === selected);

  return (
    <section id="areas" className="relative scroll-mt-20 overflow-hidden bg-navy-900 py-20 sm:py-28">
      <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-brand/15 blur-3xl" />
      <div className="container relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">Service areas</span>
          <h2 className="h-section mt-4 !text-white">
            Is your suburb <span className="text-brand">covered?</span>
          </h2>
          <p className="mt-5 text-lg text-white/65">Search your suburb or tap a pin to confirm we&apos;re in your area before you call.</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 grid overflow-hidden rounded-[2rem] shadow-[0_40px_90px_-30px_rgba(0,0,0,.6)] ring-1 ring-white/10 lg:grid-cols-12">
            {/* Panel */}
            <div className="relative flex flex-col bg-gradient-to-br from-brand via-[#F57F2A] to-[#E2671A] p-6 text-white sm:p-8 lg:col-span-5">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
              <h3 className="font-display text-3xl font-extrabold">Locations</h3>
              <p className="mt-3 text-white/90">
                We service the greater Sydney area suburb by suburb — from the Hills District and Western Sydney to the North Shore and Northern Beaches — plus our Perth coverage zone.
              </p>

              <div className="mt-6 flex gap-2" role="tablist" aria-label="City">
                {(['All', 'Sydney', 'Perth'] as Tab[]).map((t) => (
                  <button
                    key={t}
                    role="tab"
                    aria-selected={tab === t}
                    onClick={() => {
                      setTab(t);
                      setSelected(null);
                    }}
                    className={`relative rounded-full px-4 py-2 text-sm font-bold transition-colors ${tab === t ? 'text-brand' : 'bg-white/15 text-white hover:bg-white/25'}`}
                  >
                    {tab === t && <motion.span layoutId="loc-tab" className="absolute inset-0 rounded-full bg-white" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                    <span className="relative">{t} ({counts[t]})</span>
                  </button>
                ))}
              </div>

              <label className="relative mt-5 block">
                <span className="sr-only">Search your suburb</span>
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />
                <input
                  id="suburb-search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search your suburb…"
                  className="w-full rounded-2xl bg-white py-3.5 pl-11 pr-10 text-[15px] text-navy placeholder:text-navy/40 outline-none ring-4 ring-transparent focus:ring-white/40"
                />
                {q && (
                  <button onClick={() => setQ('')} className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-navy/50 hover:bg-navy/5" aria-label="Clear search">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </label>

              <div className="mt-5 flex items-center gap-3">
                <span className="rounded-full border border-white/40 px-3 py-1 text-xs font-bold uppercase tracking-widest">{tab === 'All' ? 'All locations' : `${tab} locations`}</span>
                <span className="h-px flex-1 bg-white/30" />
              </div>

              <ul className="mt-4 grid max-h-[300px] grid-cols-1 gap-2 min-[380px]:grid-cols-2 overflow-y-auto pr-1 [scrollbar-color:rgba(255,255,255,.5)_transparent] [scrollbar-width:thin] lg:max-h-[340px]">
                {shown.map((l) => (
                  <li key={l.name}>
                    <button
                      onClick={() => setSelected(l.name)}
                      className={`flex w-full items-center gap-2 rounded-xl px-3 py-3 text-left text-sm font-semibold transition-all duration-200 sm:px-3.5 sm:text-[15px] ${
                        selected === l.name ? 'bg-white text-brand shadow-lg' : 'bg-white/15 hover:-translate-y-0.5 hover:bg-white/25 hover:shadow-md'
                      }`}
                    >
                      <MapPin className="h-4 w-4 shrink-0 opacity-80" />
                      <span className="truncate">{l.name}</span>
                    </button>
                  </li>
                ))}
                {!shown.length && (
                  <li className="col-span-2 rounded-xl bg-white/15 p-4 text-sm">
                    No match for &ldquo;{q}&rdquo; — we may still cover you. Call <a href={site.phoneHref} className="font-bold underline">{site.phone}</a> to check.
                  </li>
                )}
              </ul>
              <p className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-white/80">Not listed? We travel across greater Sydney — just ask. <Link href="/service-areas" className="inline-flex items-center gap-1 font-bold text-white underline-offset-4 hover:underline">All areas <ArrowRight className="h-3.5 w-3.5" /></Link></p>
            </div>

            {/* Map */}
            <div className="relative h-[420px] bg-[#EAE6DF] sm:h-[520px] lg:col-span-7 lg:h-auto lg:min-h-[640px]">
              <MapView locations={inTab} selected={selected} onSelect={setSelected} />
              <AnimatePresence>
                {sel && (
                  <motion.div
                    key={sel.name}
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="absolute left-4 right-4 top-4 z-[500] rounded-2xl bg-white/95 p-4 shadow-glass backdrop-blur sm:right-auto sm:w-[320px]"
                  >
                    <button onClick={() => setSelected(null)} className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-navy/50 hover:bg-navy/5" aria-label="Close">
                      <X className="h-4 w-4" />
                    </button>
                    <p className="text-xs font-bold uppercase tracking-widest text-brand">{sel.region}</p>
                    <p className="mt-1 font-display text-2xl font-extrabold text-navy">{sel.name}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-navy/60"><Clock className="h-4 w-4 text-brand" /> Glazier available 24/7 · Same-day response</p>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <a href={site.phoneHref} className="btn-dark !px-3 !py-2.5 !text-sm"><Phone className="h-4 w-4" /> Call</a>
                      <a href="#quote" className="btn-primary !px-3 !py-2.5 !text-sm">Free quote</a>
                    </div>
                    <Link href={locationHref(sel.slug)} className="group mt-3 flex items-center justify-between rounded-xl bg-sand px-3.5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white">
                      Glass services in {sel.name} <ArrowRight className="h-4 w-4 text-brand transition-transform group-hover:translate-x-1" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
