'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronLeft, ChevronRight, Expand, MapPin, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Project } from '@/lib/site';

// Bento layout for a 4-column grid with fixed-height rows (dense packing fills gaps)
const span = (i: number) =>
  (i < 8 ? ['col-span-2 row-span-2', '', 'row-span-2', '', '', '', '', ''][i] : i % 5 === 0 ? 'col-span-2' : '');

export default function ProjectGallery({ items, initial = 8 }: { items: Project[]; initial?: number }) {
  const cats = useMemo(() => ['All', ...Array.from(new Set(items.map((p) => p.category)))], [items]);
  const counts = useMemo(() => Object.fromEntries(cats.map((c) => [c, c === 'All' ? items.length : items.filter((p) => p.category === c).length])), [cats, items]);
  const [cat, setCat] = useState('All');
  const [expanded, setExpanded] = useState(false);
  const [idx, setIdx] = useState<number | null>(null);

  const all = useMemo(() => (cat === 'All' ? items : items.filter((p) => p.category === cat)), [cat, items]);
  const shown = expanded ? all : all.slice(0, initial);
  const hidden = all.length - shown.length;

  const close = useCallback(() => setIdx(null), []);
  const step = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + all.length) % all.length)), [all.length]);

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
      {/* segmented filter */}
      <div className="-mx-5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0">
        <div className="inline-flex gap-1 rounded-full border border-navy/10 bg-sand p-1" role="tablist" aria-label="Filter projects">
          {cats.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => {
                setCat(c);
                setExpanded(false);
              }}
              className={`relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${cat === c ? 'text-white' : 'text-navy/60 hover:text-navy'}`}
            >
              {cat === c && <motion.span layoutId="proj-tab" className="absolute inset-0 rounded-full bg-navy shadow-card" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <span className="relative">{c}</span>
              <span className={`relative text-[11px] font-bold tabular-nums ${cat === c ? 'text-brand' : 'text-navy/35'}`}>{counts[c]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* bento grid */}
      <motion.div layout className="mt-8 grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[180px] sm:gap-4 lg:grid-cols-4 lg:auto-rows-[200px]">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => {
            const isMoreTile = !expanded && hidden > 0 && i === shown.length - 1;
            return (
              <motion.button
                layout
                key={p.src}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => (isMoreTile ? setExpanded(true) : setIdx(i))}
                className={`group relative overflow-hidden rounded-2xl bg-navy text-left outline-none focus-visible:ring-4 focus-visible:ring-brand/60 sm:rounded-3xl ${span(i)}`}
                aria-label={isMoreTile ? `Show ${hidden + 1} more projects` : `View ${p.title}`}
              >
                <Image src={p.src} alt={p.title} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]" />
                {isMoreTile ? (
                  <span className="absolute inset-0 grid place-items-center bg-navy/75 text-white backdrop-blur-[2px] transition-colors group-hover:bg-brand/85">
                    <span className="text-center">
                      <span className="block font-display text-3xl font-black sm:text-4xl">+{hidden + 1}</span>
                      <span className="mt-1 block text-sm font-semibold">more projects</span>
                    </span>
                  </span>
                ) : (
                  <>
                    <span className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/10 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="absolute inset-0 rounded-[inherit] ring-0 ring-inset ring-brand transition-all duration-300 group-hover:ring-[3px]" />
                    <span className="absolute right-3 top-3 grid h-9 w-9 scale-75 place-items-center rounded-full bg-white text-navy opacity-0 shadow-lg transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>
                    <span className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                      <span className="mb-1.5 hidden rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur sm:inline-block">{p.category}</span>
                      <span className={`block font-display font-bold leading-tight text-white ${i === 0 ? 'text-lg sm:text-2xl' : 'text-sm sm:text-base'}`}>{p.title}</span>
                      <span className="mt-0.5 flex items-center gap-1 text-xs text-white/70">
                        <MapPin className="h-3 w-3 text-brand" /> {p.location ?? 'Sydney'}
                      </span>
                    </span>
                  </>
                )}
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {expanded && all.length > initial && (
        <div className="mt-6 text-center">
          <button onClick={() => setExpanded(false)} className="btn-outline">
            Show less <ChevronDown className="h-4 w-4 rotate-180" />
          </button>
        </div>
      )}

      {/* lightbox */}
      <AnimatePresence>
        {idx !== null && all[idx] && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-900/95 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-label={all[idx].title}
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
            <motion.figure key={all[idx].src} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="relative h-[78vh] w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
              <Image src={all[idx].src} alt={all[idx].title} fill sizes="100vw" className="rounded-2xl object-contain" />
              <figcaption className="absolute -bottom-12 left-0 right-0 text-center text-white">
                <span className="font-semibold">{all[idx].title}</span>
                <span className="text-white/50"> · {all[idx].category} · {idx + 1}/{all.length}</span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
