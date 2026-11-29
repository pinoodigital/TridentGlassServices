'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Project } from '@/lib/site';

export default function ProjectGallery({ items, limit, showFilters = true }: { items: Project[]; limit?: number; showFilters?: boolean }) {
  const cats = useMemo(() => ['All', ...Array.from(new Set(items.map((p) => p.category)))], [items]);
  const [cat, setCat] = useState('All');
  const [idx, setIdx] = useState<number | null>(null);
  const list = useMemo(() => {
    const f = cat === 'All' ? items : items.filter((p) => p.category === cat);
    return limit ? f.slice(0, limit) : f;
  }, [cat, items, limit]);

  const close = useCallback(() => setIdx(null), []);
  const step = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [idx, close, step]);

  return (
    <div>
      {showFilters && (
        <div className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Filter projects">
          {cats.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                cat === c ? 'bg-navy text-white shadow-card' : 'bg-sand text-navy/70 hover:bg-navy/10 hover:text-navy'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <motion.div layout className="columns-2 gap-3 sm:gap-4 lg:columns-3 [&>*]:mb-3 sm:[&>*]:mb-4">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.button
              layout
              key={p.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              onClick={() => setIdx(i)}
              className={`group relative block w-full overflow-hidden rounded-2xl bg-sand text-left ring-brand/0 ring-offset-2 transition-shadow duration-300 hover:ring-2 hover:ring-brand/70 sm:rounded-3xl ${i % 3 === 1 ? 'aspect-[4/5]' : 'aspect-[3/4]'}`}
            >
              <Image src={p.src} alt={p.title} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
              <span className="absolute right-4 top-4 grid h-10 w-10 scale-90 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition-all group-hover:scale-100 group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-3 transition-transform duration-500 ease-out sm:p-5 sm:group-hover:-translate-y-2">
                <span className="hidden rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white sm:inline">{p.category}</span>
                <p className="font-display text-sm font-bold leading-tight text-white sm:mt-3 sm:text-xl">{p.title}</p>
                <p className="text-xs text-white/70 sm:text-sm">{p.location ?? 'Sydney'}</p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {idx !== null && list[idx] && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-900/95 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-label={list[idx].title}
          >
            <button className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={close} aria-label="Close">
              <X className="h-6 w-6" />
            </button>
            <button className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next">
              <ChevronRight className="h-6 w-6" />
            </button>
            <motion.figure key={list[idx].src} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="relative h-[78vh] w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
              <Image src={list[idx].src} alt={list[idx].title} fill sizes="100vw" className="rounded-2xl object-contain" />
              <figcaption className="absolute -bottom-12 left-0 right-0 text-center text-white">
                <span className="font-semibold">{list[idx].title}</span>
                <span className="text-white/50"> · {list[idx].category} · {idx + 1}/{list.length}</span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
