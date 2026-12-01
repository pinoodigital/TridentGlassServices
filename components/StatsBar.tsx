'use client';

import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Clock, MapPin, Star, Wrench } from 'lucide-react';
import { site } from '@/lib/site';

function Count({ to, decimals = 0, start }: { to: number; decimals?: number; start: boolean }) {
  const reduce = useReducedMotion();
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!start || reduce) return;
    const c = animate(0, to, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: setV });
    return () => c.stop();
  }, [start, reduce, to]);
  return <span className="tabular-nums">{v.toFixed(decimals)}</span>;
}

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const rating = Number(site.rating);

  const stats = [
    {
      icon: Wrench,
      value: <><Count to={14} start={inView} /><span className="text-brand">+</span></>,
      label: 'Years experience',
      detail: <span>Across Sydney</span>,
    },
    {
      icon: Star,
      value: <Count to={rating} decimals={1} start={inView} />,
      label: 'Customer rating',
      detail: (
        <span className="flex items-center gap-0.5" aria-label={`${site.rating} out of 5 stars`}>
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span key={i} initial={{ scale: 0, rotate: -40 }} animate={inView ? { scale: 1, rotate: 0 } : {}} transition={{ delay: 0.6 + i * 0.08, type: 'spring', stiffness: 400, damping: 14 }}>
              <Star className="h-2.5 w-2.5 fill-brand text-brand" />
            </motion.span>
          ))}
        </span>
      ),
    },
    {
      icon: MapPin,
      value: <Count to={site.suburbsCount} start={inView} />,
      label: 'Suburbs covered',
      detail: <a href="#areas" className="font-semibold text-brand underline-offset-4 hover:underline">Check your suburb →</a>,
    },
    {
      icon: Clock,
      value: <>24<span className="text-brand">/</span>7</>,
      label: 'Emergency call-outs',
      detail: (
        <span className="flex items-center gap-1.5 font-semibold text-emerald-600">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Available now
        </span>
      ),
    },
  ];

  return (
    <div className="container relative z-10 -mt-14 sm:-mt-16">
      <div
        ref={ref}
        className="relative overflow-hidden rounded-[1.5rem] bg-white/90 p-1.5 shadow-[0_40px_80px_-35px_rgba(0,23,54,.55)] ring-1 ring-white/60 backdrop-blur-xl"
      >
        {/* orange top accent */}
        <motion.span
          className="absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-brand via-[#FFB37A] to-brand"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="grid grid-cols-2 gap-1 sm:gap-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ y: 16 }}
              animate={inView ? { y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl px-4 py-3 transition-colors max-lg:[&:nth-child(-n+2)]:border-b max-lg:[&:nth-child(-n+2)]:border-navy/5 duration-300 hover:bg-navy sm:px-5 sm:py-4"
            >
              {/* faint big number watermark */}
              <s.icon className="pointer-events-none absolute -bottom-3 -right-3 hidden h-16 w-16 text-navy/[.035] sm:block transition-all duration-500 group-hover:-rotate-12 group-hover:text-white/[.07]" aria-hidden />
              <div className="relative flex items-center gap-3">
                <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand to-[#FF9A52] text-white shadow-[0_8px_16px_-8px_rgba(252,110,8,.7)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <s.icon className="h-[18px] w-[18px]" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-xl font-black leading-none tracking-tight text-navy transition-colors duration-300 group-hover:text-white sm:text-2xl">{s.value}</p>
                  <p className="mt-1 text-[11px] font-medium text-navy/55 transition-colors duration-300 group-hover:text-white/60 sm:text-[10px] sm:font-semibold sm:uppercase sm:tracking-wider">{s.label}</p>
                  <div className="mt-0.5 hidden text-[11px] text-navy/60 transition-colors duration-300 group-hover:text-white/75 sm:block">{s.detail}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
