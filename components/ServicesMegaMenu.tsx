'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Clock, Phone } from 'lucide-react';
import { useState } from 'react';
import { serviceGroups, serviceHref, services, site } from '@/lib/site';
import { iconFor } from '@/lib/serviceIcons';

export default function ServicesMegaMenu() {
  const [active, setActive] = useState(services[0].slug);
  const cur = services.find((s) => s.slug === active) ?? services[0];
  const CurIcon = iconFor(cur.slug);

  return (
    <div className="w-[920px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-[1.75rem] border border-navy/10 bg-white shadow-[0_40px_80px_-24px_rgba(0,23,54,.4)]">
      <div className="grid grid-cols-[1fr_300px]">
        {/* grouped list */}
        <div className="columns-2 gap-6 p-6">
          {serviceGroups.map((g) => (
            <div key={g} className="mb-5 break-inside-avoid last:mb-0">
              <p className="mb-2 flex items-center gap-2 px-2 text-[11px] font-bold uppercase tracking-[0.16em] text-navy/40">
                <span className="h-px w-4 bg-brand" /> {g}
              </p>
              <ul className="grid gap-0.5">
                {services
                  .filter((s) => s.group === g)
                  .map((s) => {
                    const Icon = iconFor(s.slug);
                    const on = s.slug === active;
                    return (
                      <li key={s.slug}>
                        <Link
                          href={serviceHref(s.slug)}
                          onMouseEnter={() => setActive(s.slug)}
                          onFocus={() => setActive(s.slug)}
                          className={`group/item flex items-center gap-3 rounded-xl px-2 py-1.5 text-sm font-semibold transition-all duration-200 ${on ? 'bg-sand text-navy' : 'text-navy/70 hover:text-navy'}`}
                        >
                          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-all duration-200 ${on ? 'bg-brand text-white shadow-[0_6px_14px_-6px_rgba(252,110,8,.8)]' : 'bg-brand-50 text-brand'}`}>
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="flex-1">{s.name}</span>
                          <ArrowRight className={`h-3.5 w-3.5 transition-all duration-200 ${on ? 'translate-x-0 text-brand opacity-100' : '-translate-x-1 opacity-0'}`} />
                        </Link>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>

        {/* preview */}
        <div className="relative m-2 ml-0 overflow-hidden rounded-[1.4rem] bg-navy text-white">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={cur.slug} className="absolute inset-0" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
              <Image src={cur.image} alt="" fill sizes="300px" className="object-cover" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/75 to-navy/10" />
          <div className="relative flex h-full flex-col justify-end p-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={cur.slug} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand shadow-[0_10px_20px_-8px_rgba(252,110,8,.8)]">
                  <CurIcon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-brand">{cur.group}</p>
                <p className="mt-1 font-display text-xl font-bold leading-tight">{cur.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{cur.short}</p>
                <ul className="mt-3 grid gap-1">
                  {cur.points.slice(0, 3).map((p) => (
                    <li key={p} className="flex items-center gap-2 text-xs text-white/85">
                      <Check className="h-3.5 w-3.5 text-brand" /> {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
            <Link href={serviceHref(cur.slug)} className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-brand hover:text-white">
              View service <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* footer strip */}
      <div className="flex items-center justify-between gap-4 border-t border-navy/10 bg-sand/60 px-6 py-3.5 text-sm">
        <p className="flex items-center gap-2 text-navy/65">
          <Clock className="h-4 w-4 text-brand" /> Broken glass? Emergency call-outs 24/7
        </p>
        <div className="flex items-center gap-5">
          <Link href="/services" className="inline-flex items-center gap-1.5 font-bold text-navy transition-all hover:gap-2.5 hover:text-brand">
            All {services.length} services <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={site.phoneHref} className="inline-flex items-center gap-2 font-bold text-navy hover:text-brand">
            <Phone className="h-4 w-4 text-brand" /> {site.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
