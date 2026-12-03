'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { ArrowRight, Briefcase, CalendarCheck, ChevronDown, Clock, FolderOpen, Layers, Mail, Newspaper, Phone, Users, X } from 'lucide-react';
import { useState } from 'react';
import { serviceHref, services, site } from '@/lib/site';
import { iconFor } from '@/lib/serviceIcons';

const links = [
  { label: 'About us', href: '/#why-us', icon: Users, note: 'Why Sydney trusts Trident' },
  { label: 'Projects', href: '/#projects', icon: FolderOpen, note: 'Recent work around Sydney' },
  { label: 'Consultation', href: '/consultation', icon: CalendarCheck, note: 'Book an on-site visit' },
  { label: 'Blogs', href: '/blogs', icon: Newspaper, note: 'Glass tips & advice' },
  { label: 'Careers', href: '/careers', icon: Briefcase, note: 'Join our team' },
  { label: 'Contact us', href: '/#quote', icon: Mail, note: 'Free quotes & enquiries' },
];

const item: Variants = {
  hidden: { opacity: 0, x: 24 },
  show: (i: number) => ({ opacity: 1, x: 0, transition: { delay: 0.08 + i * 0.045, duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } }),
};

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [svc, setSvc] = useState(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex flex-col overflow-hidden bg-navy-900 text-white xl:hidden"
          initial={{ clipPath: 'circle(0% at calc(100% - 44px) 56px)' }}
          animate={{ clipPath: 'circle(150% at calc(100% - 44px) 56px)' }}
          exit={{ clipPath: 'circle(0% at calc(100% - 44px) 56px)' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          role="dialog"
          aria-label="Menu"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/25 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sky-500/10 blur-[100px]" />

          {/* top bar */}
          <div className="relative flex items-center justify-between px-5 pb-2 pt-4">
            <Link href="/" onClick={onClose} className="relative block h-10 w-[140px]" aria-label="Home">
              <Image src="/logo-white.png" alt="Trident Glass Services" fill className="object-contain object-left" sizes="140px" />
            </Link>
            <button onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-brand" aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex-1 overflow-y-auto overscroll-contain px-5 pb-4">
            {/* services */}
            <motion.div custom={0} variants={item} initial="hidden" animate="show" className="mt-3 overflow-hidden rounded-3xl border border-white/10 bg-white/[.04]">
              <button onClick={() => setSvc((v) => !v)} className="flex w-full items-center gap-4 p-4 text-left" aria-expanded={svc}>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand shadow-[0_10px_20px_-8px_rgba(252,110,8,.8)]"><Layers className="h-5 w-5" /></span>
                <span className="flex-1">
                  <span className="block font-display text-lg font-bold">Services</span>
                  <span className="block text-xs text-white/55">{services.length} glass services</span>
                </span>
                <ChevronDown className={`h-5 w-5 text-brand transition-transform duration-300 ${svc ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {svc && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                    <div className="grid grid-cols-3 gap-2 px-3 pb-3">
                      {services.map((s, i) => {
                        const Icon = iconFor(s.slug);
                        return (
                          <motion.div key={s.slug} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}>
                            <Link href={serviceHref(s.slug)} onClick={onClose} className="flex h-full flex-col items-center gap-2 rounded-2xl bg-white/[.06] px-1.5 py-3 text-center transition-colors active:bg-brand hover:bg-white/[.12]">
                              <Icon className="h-5 w-5 text-brand" />
                              <span className="text-[11px] font-semibold leading-tight text-white/85">{s.name}</span>
                            </Link>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* links */}
            <nav className="mt-3 grid gap-2" aria-label="Mobile">
              {links.map((l, i) => (
                <motion.div key={l.href} custom={i + 1} variants={item} initial="hidden" animate="show">
                  <Link href={l.href} onClick={onClose} className="group flex items-center gap-4 rounded-2xl px-4 py-3 transition-colors hover:bg-white/[.06] active:bg-white/[.1]">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/[.08] text-white/80 transition-colors group-hover:bg-brand group-hover:text-white">
                      <l.icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="flex-1">
                      <span className="block font-display text-[17px] font-bold">{l.label}</span>
                      <span className="block text-xs text-white/50">{l.note}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-white/30 transition-all group-hover:translate-x-1 group-hover:text-brand" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.p custom={links.length + 1} variants={item} initial="hidden" animate="show" className="mt-4 flex items-center gap-2 rounded-2xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
              <Clock className="h-4 w-4" /> Emergency call-outs available 24/7
            </motion.p>
          </div>

          {/* bottom actions */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="relative grid grid-cols-2 gap-2 border-t border-white/10 bg-navy-900/90 px-5 pt-3 backdrop-blur"
            style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
          >
            <a href={site.phoneHref} className="btn-ghost !py-3.5"><Phone className="h-4 w-4 text-brand" /> Call now</a>
            <Link href="/#quote" onClick={onClose} className="btn-primary !py-3.5">Free quote</Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
