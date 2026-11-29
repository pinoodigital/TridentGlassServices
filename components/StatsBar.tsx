'use client';

import { animate, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Clock, MapPin, Star, Wrench } from 'lucide-react';
import { site } from '@/lib/site';

function Count({ to, decimals = 0, suffix = '' }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(x) });
    return () => c.stop();
  }, [inView, reduce, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const stats = [
  { icon: Wrench, node: <Count to={14} suffix="+" />, label: 'Years experience' },
  { icon: Star, node: <Count to={Number(site.rating)} decimals={1} />, label: 'Customer rating' },
  { icon: MapPin, node: <Count to={site.suburbsCount} />, label: 'Suburbs covered' },
  { icon: Clock, node: <>24/7</>, label: 'Emergency call-outs' },
];

export default function StatsBar() {
  return (
    <div className="container relative z-10 -mt-16">
      <div className="grid grid-cols-2 overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_70px_-30px_rgba(0,23,54,.45)] ring-1 ring-navy/5 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`group flex items-center gap-4 p-5 transition-colors duration-300 hover:bg-sand sm:p-7 ${i % 2 ? 'border-l border-navy/5' : ''} ${i > 1 ? 'border-t border-navy/5 lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
            <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white sm:grid">
              <s.icon className="h-6 w-6" />
            </span>
            <div>
              <p className="font-display text-3xl font-black text-navy sm:text-4xl">{s.node}</p>
              <p className="text-sm text-navy/55">{s.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
