'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { Award, Clock, Gem, ShieldCheck, Tag } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/lib/site';

const reasons = [
  { icon: Clock, title: '24/7 fast response', text: 'Emergency call-outs day or night, with same-day response to make broken glass safe.', image: '/projects/door-repair-8.jpg', stat: 'Same day', statLabel: 'urgent response' },
  { icon: Gem, title: 'Premium materials', text: 'Quality glass and hardware chosen to suit the job — built to last.', image: '/projects/partition-8.jpg', stat: '17', statLabel: 'glass services' },
  { icon: Tag, title: 'Free, clear quotes', text: 'Upfront, no-obligation pricing. Seniors discounts available.', image: '/projects/shower-3.jpg', stat: '$0', statLabel: 'to get a quote' },
  { icon: ShieldCheck, title: 'Accredited & trusted', text: `AGWA member #${site.agwa} and an NSW Government supplier.`, image: '/projects/window-6.jpg', stat: 'AGWA', statLabel: `member #${site.agwa}` },
];
const DURATION = 5000;
const ring = 'CERTIFIED GLAZIERS • SYDNEY • ';

export default function WhyTrident() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-120px' });
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);
  const running = inView && !hover && !reduce;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % reasons.length), DURATION);
    return () => clearTimeout(t);
  }, [active, running]);

  const r = reasons[active];

  return (
    <div ref={ref} className="container grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      {/* Left: copy + interactive list */}
      <div className="lg:col-span-6" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <span className="eyebrow">Why Trident</span>
        <h2 className="h-section mt-4 [text-wrap:balance]">
          Glass experts <span className="text-brand">you can trust.</span>
        </h2>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-navy/65">
          Property managers, businesses and homeowners across Sydney call us because we turn up fast and do the job right.
        </p>

        <ul className="mt-8 border-t border-navy/10">
          {reasons.map((x, i) => {
            const on = i === active;
            return (
              <li key={x.title} className="border-b border-navy/10">
                <button onClick={() => setActive(i)} className="group relative flex w-full items-start gap-4 py-5 text-left" aria-expanded={on}>
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-all duration-500 ${on ? 'rotate-0 bg-brand text-white shadow-[0_10px_24px_-8px_rgba(252,110,8,.7)]' : '-rotate-6 bg-white text-navy/50 group-hover:rotate-0 group-hover:text-brand'}`}>
                    <x.icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-4">
                      <span className={`font-display text-lg font-bold transition-colors sm:text-xl ${on ? 'text-navy' : 'text-navy/55 group-hover:text-navy'}`}>{x.title}</span>
                      <span className={`font-display text-sm font-bold tabular-nums transition-colors ${on ? 'text-brand' : 'text-navy/25'}`}>0{i + 1}</span>
                    </span>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.span key="t" className="block overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                          <span className="block pt-1.5 leading-relaxed text-navy/65">{x.text}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                  {/* progress */}
                  {on && (
                    <span className="absolute -bottom-px left-0 right-0 h-0.5 overflow-hidden">
                      <motion.span
                        key={`${active}-${running}`}
                        className="block h-full bg-brand"
                        initial={{ width: running ? '0%' : '100%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: running ? DURATION / 1000 : 0, ease: 'linear' }}
                      />
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Right: animated visual */}
      <div className="relative lg:col-span-6">
        <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2.25rem] bg-navy shadow-[0_40px_80px_-30px_rgba(0,23,54,.5)] sm:aspect-[5/5] lg:aspect-[4/5] lg:max-w-none">
          <AnimatePresence initial={false}>
            <motion.div
              key={r.image}
              className="absolute inset-0"
              initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 0 100% round 2.25rem)' }}
              animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0 0 0 0% round 2.25rem)' }}
              exit={{ opacity: 0.999 }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            >
              <motion.div className="absolute inset-0" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}>
                <Image src={r.image} alt={r.title} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/10 to-transparent" />
            </motion.div>
          </AnimatePresence>

          {/* stat card */}
          <div className="absolute inset-x-5 bottom-5 sm:inset-x-6 sm:bottom-6">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} transition={{ duration: 0.45, delay: 0.25 }} className="flex items-end justify-between gap-4 text-white">
                <div>
                  <p className="font-display text-4xl font-black leading-none sm:text-5xl">{r.stat}</p>
                  <p className="mt-1.5 text-sm text-white/75">{r.statLabel}</p>
                </div>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur-md">
                  <r.icon className="h-6 w-6" />
                </span>
              </motion.div>
            </AnimatePresence>
            <div className="mt-4 flex gap-1.5">
              {reasons.map((_, i) => (
                <button key={i} onClick={() => setActive(i)} aria-label={`Show ${reasons[i].title}`} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i === active ? 'bg-brand' : 'bg-white/30 hover:bg-white/60'}`} />
              ))}
            </div>
          </div>
        </div>

        {/* spinning badge */}
        <div className="absolute -left-2 -top-6 h-32 w-32 sm:-left-8 sm:h-36 sm:w-36" aria-hidden>
          <div className="absolute inset-0 rounded-full bg-white shadow-[0_20px_40px_-15px_rgba(0,23,54,.35)]" />
          <motion.svg viewBox="0 0 100 100" className="absolute inset-0" animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}>
            <defs>
              <path id="ring" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <text className="fill-navy font-sans text-[8.2px] font-bold tracking-[0.18em]">
              <textPath href="#ring">{ring}</textPath>
            </text>
          </motion.svg>
          <div className="absolute inset-[30%] grid place-items-center rounded-full bg-navy text-white">
            <span className="text-center leading-none">
              <span className="block font-display text-lg font-black sm:text-xl">{site.years}</span>
              <span className="block text-[8px] font-semibold uppercase tracking-wider text-white/70">years</span>
            </span>
          </div>
        </div>

        {/* floating chip */}
        <motion.a
          href={site.nswSupplierUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute -right-2 top-10 hidden items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-[0_20px_40px_-15px_rgba(0,23,54,.35)] ring-brand/0 transition-shadow hover:ring-2 hover:ring-brand/60 sm:-right-6 sm:flex"
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Award className="h-5 w-5 text-brand" />
          <span className="text-sm font-bold text-navy">NSW Gov. supplier</span>
        </motion.a>
      </div>
    </div>
  );
}
