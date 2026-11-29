'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Expand, MapPin, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Project } from '@/lib/site';

export default function ProjectGallery({ items }: { items: Project[] }) {
  const cats = useMemo(() => ['All', ...Array.from(new Set(items.map((p) => p.category)))], [items]);
  const [cat, setCat] = useState('All');
  const [idx, setIdx] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });
  const track = useRef<HTMLDivElement>(null);

  const list = useMemo(() => (cat === 'All' ? items : items.filter((p) => p.category === cat)), [cat, items]);

  const onScroll = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 1);
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
  }, []);

  useEffect(() => {
    track.current?.scrollTo({ left: 0 });
    const t = setTimeout(onScroll, 50);
    return () => clearTimeout(t);
  }, [cat, onScroll]);

  const page = (dir: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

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
      {/* filters + arrows */}
      <div className="container flex items-end justify-between gap-6">
        <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
          <div className="flex gap-6 border-b border-white/10 sm:gap-8" role="tablist" aria-label="Filter projects">
            {cats.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={`relative shrink-0 whitespace-nowrap pb-3.5 text-sm font-semibold transition-colors sm:text-[15px] ${cat === c ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
              >
                {c}
                {cat === c && <motion.span layoutId="proj-underline" className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-brand" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              </button>
            ))}
          </div>
        </div>
        <div className="hidden shrink-0 gap-2 sm:flex">
          {[-1, 1].map((d) => (
            <button
              key={d}
              onClick={() => page(d)}
              disabled={d < 0 ? edges.start : edges.end}
              aria-label={d < 0 ? 'Previous projects' : 'Next projects'}
              className="grid h-12 w-12 place-items-center rounded-full border border-white/20 text-white transition-all hover:border-brand hover:bg-brand disabled:pointer-events-none disabled:opacity-30"
            >
              {d < 0 ? <ArrowLeft className="h-5 w-5" /> : <ArrowRight className="h-5 w-5" />}
            </button>
          ))}
        </div>
      </div>

      {/* filmstrip */}
      <div
        ref={track}
        onScroll={onScroll}
        className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] sm:gap-5 [&::-webkit-scrollbar]:hidden"
        style={{ paddingInline: 'max(1.25rem, calc((100vw - 1280px) / 2 + 2rem))', scrollPaddingInline: 'max(1.25rem, calc((100vw - 1280px) / 2 + 2rem))' }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p, i) => (
            <motion.button
              layout
              key={p.src}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.45, delay: Math.min(i, 6) * 0.04, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setIdx(i)}
              className="group relative h-[340px] w-[250px] shrink-0 snap-start overflow-hidden rounded-[1.75rem] bg-navy-700 text-left outline-none ring-1 ring-white/10 focus-visible:ring-4 focus-visible:ring-brand sm:h-[420px] sm:w-[300px]"
              aria-label={`View ${p.title}`}
            >
              <Image src={p.src} alt={p.title} fill sizes="300px" className="object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:brightness-110" />
              <span className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/20 to-transparent" />
              <span className="absolute left-4 top-4 font-display text-sm font-black tabular-nums text-white/70">{String(i + 1).padStart(2, '0')}</span>
              <span className="absolute right-4 top-4 grid h-10 w-10 scale-75 place-items-center rounded-full bg-brand text-white opacity-0 shadow-lg transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <span className="absolute inset-x-0 bottom-0 p-5">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand">{p.category}</span>
                <span className="mt-1.5 block font-display text-xl font-bold leading-tight text-white">{p.title}</span>
                <span className="mt-3 flex items-center justify-between border-t border-white/15 pt-3 text-sm text-white/70">
                  <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-brand" /> {p.location ?? 'Sydney'}</span>
                  <span className="translate-x-[-6px] font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">View →</span>
                </span>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {/* progress */}
      <div className="container mt-8 flex items-center gap-4">
        <span className="font-display text-sm font-bold tabular-nums text-white">{String(list.length).padStart(2, '0')} <span className="text-white/40">projects</span></span>
        <div className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-white/10">
          <motion.div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand to-[#FFB37A]" animate={{ width: `${Math.max(8, progress * 100)}%` }} transition={{ type: 'spring', stiffness: 200, damping: 30 }} />
        </div>
        <span className="hidden text-sm text-white/40 sm:block">Drag or use the arrows</span>
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {idx !== null && list[idx] && (
          <motion.div className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-900/95 p-4 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} role="dialog" aria-label={list[idx].title}>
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
