'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MessageSquareReply, PenLine, Quote, Star } from 'lucide-react';
import { useRef, useState } from 'react';
import type { Review, ReviewData } from '@/lib/reviews';

export function GoogleG({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function Stars({ n, className = 'h-4 w-4' }: { n: number; className?: string }) {
  return (
    <span className="flex gap-0.5" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`${className} ${i <= Math.round(n) ? 'fill-[#FBBC04] text-[#FBBC04]' : 'fill-navy/10 text-navy/10'}`} />
      ))}
    </span>
  );
}

const palette = ['bg-[#1a73e8]', 'bg-[#e8710a]', 'bg-[#188038]', 'bg-[#a142f4]', 'bg-[#d93025]', 'bg-[#12b5cb]', 'bg-navy'];

function Avatar({ r }: { r: Review }) {
  const [broken, setBroken] = useState(false);
  if (r.photo && !broken)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={r.photo} alt="" referrerPolicy="no-referrer" loading="lazy" onError={() => setBroken(true)} className="h-11 w-11 shrink-0 rounded-full object-cover" />;
  const c = palette[(r.author.charCodeAt(0) || 0) % palette.length];
  return <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full font-display text-lg font-bold text-white ${c}`}>{r.author.charAt(0).toUpperCase()}</span>;
}

function ReviewCard({ r }: { r: Review }) {
  const [open, setOpen] = useState(false);
  const long = r.text.length > 220;
  return (
    <article className="group relative flex w-[300px] shrink-0 flex-col rounded-3xl bg-white p-6 shadow-[0_20px_50px_-30px_rgba(0,23,54,.35)] ring-1 ring-navy/[.06] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,23,54,.45)] hover:ring-brand/30 sm:w-[360px]">
      <Quote className="absolute right-5 top-5 h-8 w-8 fill-brand/10 text-transparent transition-colors group-hover:fill-brand/20" />
      <header className="flex items-center gap-3 pr-8">
        <Avatar r={r} />
        <div className="min-w-0">
          {r.authorUrl ? (
            <a href={r.authorUrl} target="_blank" rel="noopener noreferrer" className="block truncate font-display font-bold text-navy hover:text-brand">{r.author}</a>
          ) : (
            <p className="truncate font-display font-bold text-navy">{r.author}</p>
          )}
          {r.relative && <p className="text-xs text-navy/45">{r.relative}</p>}
        </div>
      </header>
      <div className="mt-4 flex items-center gap-2">
        <Stars n={r.rating} />
        <GoogleG className="ml-auto h-4 w-4" />
      </div>
      <p className={`mt-3 whitespace-pre-line text-[15px] leading-relaxed text-navy/75 ${open ? '' : 'line-clamp-5'}`}>{r.text}</p>
      {long && (
        <button onClick={() => setOpen((v) => !v)} className="mt-2 self-start text-sm font-semibold text-brand hover:underline">
          {open ? 'Show less' : 'Read more'}
        </button>
      )}
      {r.reply && open && (
        <div className="mt-4 rounded-2xl bg-sand p-3.5 text-sm text-navy/70">
          <p className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy/50"><MessageSquareReply className="h-3.5 w-3.5 text-brand" /> Reply from Trident</p>
          <p className="line-clamp-4">{r.reply}</p>
        </div>
      )}
    </article>
  );
}

function Row({ items, reverse, still }: { items: Review[]; reverse?: boolean; still: boolean }) {
  if (still)
    return (
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:px-8 [scrollbar-width:none]">
        {items.map((r) => <div key={r.id} className="snap-start">{<ReviewCard r={r} />}</div>)}
      </div>
    );
  const loop = items.length < 6 ? [...items, ...items, ...items] : items;
  const dur = Math.max(40, loop.length * 9);
  return (
    <div className="group/row relative">
      <div
        className="flex w-max items-start gap-4 py-3 hover:[animation-play-state:paused] group-hover/row:[animation-play-state:paused]"
        style={{ animation: `marquee ${dur}s linear infinite${reverse ? ' reverse' : ''}` }}
      >
        {[...loop, ...loop].map((r, i) => <ReviewCard key={`${r.id}-${i}`} r={r} />)}
      </div>
    </div>
  );
}

export default function ReviewsShowcase({ data, className = '' }: { data: ReviewData; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { reviews } = data;
  const two = reviews.length >= 8;
  const rowA = two ? reviews.filter((_, i) => i % 2 === 0) : reviews;
  const rowB = two ? reviews.filter((_, i) => i % 2 === 1) : [];

  return (
    <section id="reviews" ref={ref} className={`relative scroll-mt-20 overflow-hidden bg-white py-20 sm:py-28 ${className}`}>
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand/[.07] blur-[100px]" />

      <div className="container relative grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="eyebrow">Google reviews</span>
          <h2 className="h-section mt-4 [text-wrap:balance]">
            Sydney rates us <span className="text-brand">{data.rating.toFixed(1)} stars.</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-navy/65">
            {reviews.length
              ? 'Real reviews from homeowners, businesses and property managers — straight from our Google Business Profile.'
              : `See what ${data.total}+ homeowners, businesses and property managers say about us on Google.`}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative overflow-hidden rounded-[2rem] bg-navy p-6 text-white shadow-[0_40px_80px_-35px_rgba(0,23,54,.6)] sm:p-7">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/30 blur-3xl" />
            <div className="relative flex items-center gap-5">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white"><GoogleG className="h-9 w-9" /></span>
              <div>
                <p className="flex items-baseline gap-2">
                  <span className="font-display text-5xl font-black leading-none">{data.rating.toFixed(1)}</span>
                  <span className="text-sm text-white/60">/ 5</span>
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <Stars n={data.rating} className="h-4 w-4" />
                  <span className="text-sm text-white/70">{data.total} reviews</span>
                </div>
              </div>
            </div>
            <div className="relative mt-6 grid grid-cols-2 gap-2">
              <a href={data.readUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3 py-3 text-[13px] font-bold sm:px-4 sm:text-sm text-navy transition-colors hover:bg-sand">
                Read on Google <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href={data.writeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-3 py-3 text-[13px] font-bold sm:px-4 sm:text-sm text-white transition-colors hover:bg-[#e5600a]">
                <PenLine className="h-4 w-4" /> Write a review
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {reviews.length > 0 && (
        <div className="relative mt-14 space-y-2 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
          <Row items={rowA} still={!!reduce} />
          {two && <Row items={rowB} reverse still={!!reduce} />}
        </div>
      )}

      {data.source !== 'snapshot' && (
        <p className="container relative mt-8 flex items-center justify-center gap-1.5 text-xs text-navy/40">
          Reviews from <GoogleG className="h-3.5 w-3.5" /> Google · updated automatically
        </p>
      )}
    </section>
  );
}
