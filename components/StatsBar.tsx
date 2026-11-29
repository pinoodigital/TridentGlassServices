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
      detail: <span>Homes &amp; businesses across Sydney</span>,
    },
    {
      icon: Star,
      value: <Count to={rating} decimals={1} start={inView} />,
      label: 'Customer rating',
      detail: (
        <span className="flex items-center gap-0.5" aria-label={`${site.rating} out of 5 stars`}>
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span key={i} initial={{ scale: 0, rotate: -40 }} animate={inView ? { scale: 1, rotate: 0 } : {}} transition={{ delay: 0.6 + i * 0.08, type: 'spring', stiffness: 400, damping: 14 }}>
              <Star className="h-3.5 w-3.5 fill-brand text-brand" />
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
    <div className="container relative z-10 -mt-20 sm:-mt-24">
      <div
        ref={ref}
        className="relative overflow-hidden rounded-[2rem] bg-white/90 p-2 shadow-[0_40px_80px_-35px_rgba(0,23,54,.55)] ring-1 ring-white/60 backdrop-blur-xl"
      >
        {/* orange top accent */}
        <motion.span
          className="absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-brand via-[#FFB37A] to-brand"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="grid grid-cols-2 gap-1 sm:gap-2 xl:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ y: 16 }}
              animate={inView ? { y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-[1.5rem] p-4 transition-colors max-xl:[&:nth-child(-n+2)]:border-b max-xl:[&:nth-child(-n+2)]:border-navy/5 duration-300 hover:bg-navy sm:p-6"
            >
              {/* faint big number watermark */}
              <s.icon className="pointer-events-none absolute -bottom-4 -right-4 hidden h-24 w-24 text-navy/[.035] sm:block transition-all duration-500 group-hover:-rotate-12 group-hover:text-white/[.07]" aria-hidden />
              <div className="relative flex flex-col items-start gap-3 sm:flex-row sm:gap-4">
                <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-[#FF9A52] text-white shadow-[0_10px_20px_-8px_rgba(252,110,8,.7)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 sm:h-14 sm:w-14">
                  <s.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-[1.75rem] font-black leading-none tracking-tight text-navy transition-colors duration-300 group-hover:text-white sm:text-[2.5rem]">{s.value}</p>
                  <p className="mt-1.5 text-[13px] font-medium text-navy/55 transition-colors duration-300 group-hover:text-white/60 sm:text-xs sm:font-semibold sm:uppercase sm:tracking-wider">{s.label}</p>
                  <div className="mt-2 hidden text-sm text-navy/60 transition-colors duration-300 group-hover:text-white/75 sm:block">{s.detail}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
