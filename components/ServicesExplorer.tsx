'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AppWindow, ArrowRight, ArrowUpRight, Building2, Check, CookingPot, DoorClosed, DoorOpen, Fence, House, Layers, RefreshCw,
  Ruler, ShowerHead, Sparkles, Store, Table, ToggleRight, Waves, Wrench, type LucideIcon,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { serviceGroups, services, type Service } from '@/lib/site';

const icons: Record<string, LucideIcon> = {
  'glass-repairs': Wrench,
  'glass-replacement': RefreshCw,
  'sliding-glass-doors': DoorOpen,
  'shower-screens': ShowerHead,
  'office-partitions': Building2,
  'pool-fencing': Waves,
  'window-glazing': AppWindow,
  'shop-fronts': Store,
  'double-glazing': Layers,
  'windows-doors': DoorClosed,
  'glass-balustrade': Fence,
  'glass-roof': House,
  'glass-splashbacks': CookingPot,
  mirrors: Sparkles,
  'table-tops': Table,
  'switch-glass': ToggleRight,
  'custom-glass': Ruler,
};

function Card({ s, featured, badge }: { s: Service; featured: boolean; badge?: boolean }) {
  const Icon = icons[s.slug] ?? Wrench;
  return (
    <a
      href="#quote"
      className={`group relative flex h-full flex-col justify-end overflow-hidden rounded-3xl bg-navy p-4 text-white shadow-card outline-none ring-brand/0 transition-shadow duration-300 focus-visible:ring-4 focus-visible:ring-brand/60 sm:p-6 ${
        featured ? 'min-h-[340px] sm:min-h-[476px]' : 'min-h-[190px] sm:min-h-[230px]'
      }`}
    >
      <Image
        src={s.image}
        alt=""
        fill
        sizes={featured ? '(min-width:1024px) 50vw, 100vw' : '(min-width:1024px) 25vw, 50vw'}
        className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/10 transition-opacity duration-500 group-hover:opacity-95" />
      <div className="absolute inset-0 bg-gradient-to-br from-brand/0 to-brand/0 transition-colors duration-500 group-hover:from-brand/25" />

      {/* top row */}
      <div className="absolute inset-x-4 top-4 flex items-start justify-between sm:inset-x-6 sm:top-6">
        <span className={`grid place-items-center rounded-2xl bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-md transition-all duration-300 group-hover:bg-brand group-hover:ring-brand ${featured ? 'h-14 w-14' : 'h-10 w-10 sm:h-12 sm:w-12'}`}>
          <Icon className={featured ? 'h-7 w-7' : 'h-5 w-5 sm:h-6 sm:w-6'} />
        </span>
        <span className="grid h-9 w-9 translate-x-2 place-items-center rounded-full bg-white text-navy opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:h-10 sm:w-10">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      {/* text */}
      <div className="relative">
        {badge && <span className="mb-3 inline-block rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-wider">Most requested</span>}
        <h3 className={`font-display font-extrabold leading-tight ${featured ? 'text-3xl sm:text-4xl' : 'text-base sm:text-xl'}`}>{s.name}</h3>
        <p className={`mt-2 text-white/75 ${featured ? 'max-w-md text-base' : 'hidden text-sm sm:line-clamp-2'}`}>{s.short}</p>

        {/* hover reveal */}
        <div className="grid grid-rows-[0fr] transition-all duration-500 ease-out group-hover:grid-rows-[1fr] max-sm:hidden">
          <div className="overflow-hidden">
            {featured && <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
              {s.points.slice(0, 4).map((p) => (
                <li key={p} className="flex items-center gap-2 text-sm text-white/90">
                  <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-brand"><Check className="h-2.5 w-2.5" /></span>
                  {p}
                </li>
              ))}
            </ul>}
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand">
              Get a free quote <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </div>
    </a>
  );
}

export default function ServicesExplorer() {
  const [group, setGroup] = useState<string>('All');
  const list = useMemo(() => (group === 'All' ? services.filter((s) => s.featured) : services.filter((s) => s.group === group)), [group]);
  const more = group === 'All' ? services.filter((s) => !s.featured) : [];
  const counts = useMemo(() => Object.fromEntries(serviceGroups.map((g) => [g, services.filter((s) => s.group === g).length])), []);

  return (
    <div>
      {/* filters */}
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Service categories">
        {['All', ...serviceGroups].map((g) => (
          <button
            key={g}
            role="tab"
            aria-selected={group === g}
            onClick={() => setGroup(g)}
            className={`relative inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              group === g ? 'text-white' : 'bg-sand text-navy/70 hover:bg-navy/10 hover:text-navy'
            }`}
          >
            {group === g && <motion.span layoutId="svc-tab" className="absolute inset-0 rounded-full bg-navy" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span className="relative">{g === 'All' ? 'Popular' : g}</span>
            <span className={`relative rounded-full px-1.5 text-[11px] font-bold tabular-nums ${group === g ? 'bg-brand text-white' : 'bg-white text-navy/50'}`}>
              {g === 'All' ? services.filter((s) => s.featured).length : counts[g]}
            </span>
          </button>
        ))}
      </div>

      {/* bento grid */}
      <motion.div layout className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((s, i) => {
            const featured = i === 0 && list.length > 2;
            return (
              <motion.div
                layout
                key={s.slug}
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className={featured ? 'col-span-2 lg:row-span-2' : ''}
              >
                <Card s={s} featured={featured} badge={featured && group === 'All'} />
              </motion.div>
            );
          })}
          {(() => {
            const cells = list.length + (list.length > 2 ? 3 : 0);
            if (cells % 2 === 0 && cells % 4 === 0) return null;
            return (
              <motion.div layout key="cta-tile" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }} className={cells % 2 === 0 ? 'col-span-2' : ''}>
                <a href="#quote" className="group relative flex h-full min-h-[190px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-[#E2671A] p-4 text-white shadow-card sm:min-h-[230px] sm:p-6">
                  <span className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 transition-transform duration-700 group-hover:scale-150" />
                  <span className="relative grid h-10 w-10 place-items-center rounded-2xl bg-white/20 ring-1 ring-white/30 sm:h-12 sm:w-12"><Sparkles className="h-5 w-5 sm:h-6 sm:w-6" /></span>
                  <span className="relative">
                    <span className="block font-display text-base font-extrabold leading-tight sm:text-xl">Not sure what you need?</span>
                    <span className="mt-1 hidden text-sm text-white/85 sm:block">Send a photo and we&apos;ll tell you the best fix.</span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold">Ask our glaziers <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                  </span>
                </a>
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </motion.div>

      {/* remaining services as chips */}
      {more.length > 0 && (
        <div className="mt-6 flex flex-col gap-4 rounded-3xl border border-navy/10 bg-sand p-5 sm:flex-row sm:items-center sm:p-6">
          <p className="shrink-0 text-sm font-bold uppercase tracking-widest text-navy/45">Also available</p>
          <div className="flex flex-wrap gap-2">
            {more.map((s) => {
              const Icon = icons[s.slug] ?? Wrench;
              return (
                <button
                  key={s.slug}
                  onClick={() => setGroup(s.group)}
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-navy shadow-sm ring-1 ring-navy/5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy hover:text-white"
                >
                  <Icon className="h-4 w-4 text-brand transition-colors group-hover:text-brand" />
                  {s.name}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
