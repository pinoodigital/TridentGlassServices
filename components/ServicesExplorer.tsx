'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { useMemo, useState } from 'react';
import { serviceGroups, services } from '@/lib/site';

export default function ServicesExplorer() {
  const [group, setGroup] = useState<string>('All');
  const list = useMemo(() => (group === 'All' ? services : services.filter((s) => s.group === group)), [group]);
  const [active, setActive] = useState(services[0].slug);
  const current = list.find((s) => s.slug === active) ?? list[0];

  return (
    <div>
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Service categories">
        {['All', ...serviceGroups].map((g) => (
          <button
            key={g}
            role="tab"
            aria-selected={group === g}
            onClick={() => {
              setGroup(g);
              const first = g === 'All' ? services[0] : services.find((s) => s.group === g);
              if (first) setActive(first.slug);
            }}
            className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${group === g ? 'text-white' : 'bg-sand text-navy/70 hover:text-navy'}`}
          >
            {group === g && <motion.span layoutId="svc-tab" className="absolute inset-0 rounded-full bg-navy" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span className="relative">{g}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* list */}
        <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:col-span-5 lg:mx-0 lg:max-h-[560px] lg:flex-col lg:gap-1.5 lg:overflow-y-auto lg:overflow-x-visible lg:px-0 lg:pr-2">
          {list.map((s, i) => {
            const on = s.slug === current.slug;
            return (
              <li key={s.slug} className="shrink-0">
                <button
                  onMouseEnter={() => setActive(s.slug)}
                  onFocus={() => setActive(s.slug)}
                  onClick={() => setActive(s.slug)}
                  className={`group flex w-full items-center gap-4 rounded-2xl px-4 py-3.5 text-left transition-all lg:px-5 ${
                    on ? 'bg-navy text-white shadow-card' : 'bg-white text-navy ring-1 ring-navy/10 hover:ring-navy/25 lg:bg-transparent lg:ring-0 lg:hover:translate-x-1 lg:hover:bg-sand'
                  }`}
                >
                  <span className={`hidden font-display text-sm font-bold tabular-nums lg:block ${on ? 'text-brand' : 'text-navy/30'}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span className="whitespace-nowrap font-semibold lg:whitespace-normal lg:text-lg">{s.name}</span>
                  <ArrowRight className={`ml-auto hidden h-5 w-5 transition-all lg:block ${on ? 'translate-x-0 text-brand opacity-100' : '-translate-x-2 opacity-0 group-hover:opacity-60'}`} />
                </button>
              </li>
            );
          })}
        </ul>

        {/* detail */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-[2rem] bg-navy shadow-card">
            <div className="relative aspect-[16/11] sm:aspect-[16/9]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={current.slug} className="absolute inset-0" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
                  <Image src={current.image} alt={current.name} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
              <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">{current.group}</span>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={current.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }} className="relative -mt-20 p-6 sm:p-8">
                <h3 className="font-display text-3xl font-extrabold text-white sm:text-4xl">{current.name}</h3>
                <p className="mt-3 max-w-xl text-white/70">{current.intro}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {current.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm font-medium text-white/85">
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-brand"><Check className="h-3 w-3 text-white" /></span>
                      {p}
                    </li>
                  ))}
                </ul>
                <a href="#quote" className="btn-primary mt-7">Get a quote for {current.name.toLowerCase()} <ArrowRight className="h-4 w-4" /></a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
