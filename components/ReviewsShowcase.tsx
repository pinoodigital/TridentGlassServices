'use client';

import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, PenLine, Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Review, ReviewData } from '@/lib/reviews';

const DURATION = 7000;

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

function Stars({ n, className = 'h-4 w-4', animate = false }: { n: number; className?: string; animate?: boolean }) {
  return (
    <span className="flex gap-0.5" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <motion.span
          key={i}
          initial={animate ? { scale: 0, rotate: -45 } : false}
          whileInView={animate ? { scale: 1, rotate: 0 } : undefined}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.08, type: 'spring', stiffness: 380, damping: 14 }}
        >
          <Star className={`${className} ${i <= Math.round(n) ? 'fill-[#FBBC04] text-[#FBBC04]' : 'fill-navy/10 text-navy/10'}`} />
        </motion.span>
      ))}
    </span>
  );
}

const palette = ['bg-[#1a73e8]', 'bg-[#e8710a]', 'bg-[#188038]', 'bg-[#a142f4]', 'bg-[#d93025]', 'bg-[#12b5cb]', 'bg-navy'];

function Avatar({ r, size = 'h-11 w-11 text-lg', ring = '' }: { r: Review; size?: string; ring?: string }) {
  const [broken, setBroken] = useState(false);
  if (r.photo && !broken)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={r.photo} alt="" referrerPolicy="no-referrer" loading="lazy" onError={() => setBroken(true)} className={`${size} ${ring} shrink-0 rounded-full bg-white object-cover`} />;
  const c = palette[(r.author.charCodeAt(0) || 0) % palette.length];
  return <span className={`${size} ${ring} ${c} grid shrink-0 place-items-center rounded-full font-display font-bold text-white`}>{r.author.charAt(0).toUpperCase()}</span>;
}

// Google sometimes includes star characters typed by the reviewer — drop them from the quote.
const tidy = (t: string) => t.replace(/[☆★⭐]+/g, '').replace(/^\s*[-–—:]\s*/, '').trim();

// above / below: background colours of the neighbouring sections, so the wave edges blend into them.
export default function ReviewsShowcase({ data, className = '', above = '#000E22', below = '#F6F4F0' }: { data: ReviewData; className?: string; above?: string; below?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: '-120px' });
  const { reviews } = data;
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [hold, setHold] = useState(false);
  const [open, setOpen] = useState(false);
  const running = inView && !hold && !open && !reduce && reviews.length > 1;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => go(1), DURATION);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, running]);

  function go(d: number, to?: number) {
    setOpen(false);
    setDir(d);
    setI((cur) => (to ?? (cur + d + reviews.length) % reviews.length));
  }

  const r = reviews[i];
  const text = r ? tidy(r.text) : '';
  const long = text.length > 220;

  return (
    <section id="reviews" ref={ref} className={`relative isolate scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,var(--rv-top)_50%,var(--rv-bottom)_50%)] py-20 sm:py-28 ${className}`} style={{ ['--rv-top' as string]: above, ['--rv-bottom' as string]: below }}>
      {/* wave-shaped warm band — sets the section apart without a hard rectangle */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <svg className="absolute inset-x-0 top-0 h-14 w-full sm:h-20" viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path d="M0,100 L0,58 C220,18 420,8 690,40 C960,72 1180,70 1440,22 L1440,100 Z" fill="#FC6E08" />
          <path d="M0,100 L0,72 C260,30 470,26 740,56 C1010,86 1220,80 1440,44 L1440,100 Z" fill="#FFF1E5" />
        </svg>
        <div className="absolute inset-x-0 top-14 bottom-14 bg-[#FFF1E5] sm:top-20 sm:bottom-20" />
        <svg className="absolute inset-x-0 bottom-0 h-14 w-full sm:h-20" viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path d="M0,0 L0,46 C250,86 500,90 760,58 C1020,26 1230,22 1440,62 L1440,0 Z" fill="#FC6E08" fillOpacity=".12" />
          <path d="M0,0 L0,30 C240,70 500,74 770,42 C1040,10 1240,8 1440,44 L1440,0 Z" fill="#FFF1E5" />
        </svg>
        {/* soft glows */}
        <motion.div
          className="absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-brand/20 blur-[90px]"
          animate={reduce ? undefined : { x: [0, 40, 0], y: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-[#FBBC04]/20 blur-[100px]"
          animate={reduce ? undefined : { x: [0, -30, 0], y: [0, 24, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* faint stars sprinkled across the band */}
        {[
          ['8%', '28%', 14], ['18%', '78%', 10], ['46%', '18%', 12], ['52%', '84%', 9], ['92%', '30%', 12], ['84%', '74%', 16],
        ].map(([l, t, sz], k) => (
          <motion.span
            key={k}
            className="absolute text-brand/25"
            style={{ left: l as string, top: t as string }}
            animate={reduce ? undefined : { rotate: [0, 20, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 6 + k, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Star className="fill-current" style={{ width: sz as number, height: sz as number }} />
          </motion.span>
        ))}
      </div>

      <div className={`container relative grid items-center gap-10 lg:gap-14 ${r ? 'lg:grid-cols-12' : ''}`}>
        {/* summary */}
        <div className={r ? 'lg:col-span-5' : 'mx-auto max-w-2xl text-center'}>
          <span className="eyebrow">Google reviews</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-navy [text-wrap:balance] sm:text-4xl">
            What Sydney says <span className="text-brand">about&nbsp;us.</span>
          </h2>

          <div className={`mt-6 inline-flex items-center gap-4 rounded-2xl bg-white/80 px-5 py-4 shadow-[0_20px_40px_-25px_rgba(0,23,54,.35)] ring-1 ring-navy/5 backdrop-blur ${r ? '' : 'justify-center'}`}>
            <p className="font-display text-5xl font-black leading-none tracking-tighter text-navy sm:text-6xl">{data.rating.toFixed(1)}</p>
            <div>
              <Stars n={data.rating} className="h-5 w-5 sm:h-6 sm:w-6" animate={!reduce} />
              <p className="mt-2 flex items-center gap-1.5 text-sm text-navy/60">
                <GoogleG className="h-4 w-4" /> Based on <span className="font-semibold text-navy">{data.total} reviews</span>
              </p>
            </div>
          </div>

          {reviews.length > 0 && (
            <div className={`mt-6 flex items-center gap-4 ${r ? '' : 'justify-center'}`}>
              <div className="flex -space-x-2.5">
                {reviews.slice(0, 5).map((x) => (
                  <Avatar key={x.id} r={x} size="h-10 w-10 text-sm" ring="ring-[3px] ring-white" />
                ))}
                {data.total > 5 && (
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-[11px] font-bold text-white ring-[3px] ring-white">+{data.total - 5}</span>
                )}
              </div>
              <p className="text-sm leading-snug text-navy/60">Homeowners, businesses &amp;<br />property managers</p>
            </div>
          )}

          <div className={`mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:gap-3 ${r ? '' : 'justify-center'}`}>
            <a href={data.writeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary !px-3 !py-3.5 !text-sm sm:!px-6 sm:!text-base">
              <PenLine className="h-4 w-4" /> Write a review
            </a>
            <a href={data.readUrl} target="_blank" rel="noopener noreferrer" className="btn-outline !bg-white/70 hover:!bg-navy !px-3 !py-3.5 !text-sm sm:!px-6 sm:!text-base">
              <span className="sm:hidden">All reviews</span><span className="hidden sm:inline">Read all on Google</span> <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* spotlight */}
        {r && (
          <div
            className="relative outline-none lg:col-span-7"
            tabIndex={0}
            aria-roledescription="carousel"
            aria-label="Google reviews"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') go(1);
              if (e.key === 'ArrowLeft') go(-1);
            }}
            onMouseEnter={() => setHold(true)}
            onMouseLeave={() => setHold(false)}
            onFocus={() => setHold(true)}
            onBlur={() => setHold(false)}
          >
            {/* stacked cards behind */}
            <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-[2.5deg] rounded-[2rem] bg-brand/15 sm:translate-x-5 sm:translate-y-5" aria-hidden />
            <div className="absolute inset-0 -rotate-[1.5deg] rounded-[2rem] bg-navy/[.06]" aria-hidden />

            <div className="relative overflow-hidden rounded-[2rem] bg-white p-6 shadow-[0_50px_100px_-40px_rgba(0,23,54,.45)] ring-1 ring-navy/[.06] sm:p-8">
              <svg viewBox="0 0 64 48" className="absolute -right-2 -top-3 h-32 w-40 fill-brand/[.07]" aria-hidden>
                <path d="M0 48V28C0 12 8 2 24 0l2 6C17 9 13 15 13 22h11v26H0zm38 0V28C38 12 46 2 62 0l2 6c-9 3-13 9-13 16h11v26H38z" />
              </svg>

              <div className="relative flex items-center gap-3">
                <Stars n={r.rating} />
                <span className="whitespace-nowrap text-sm text-navy/45">{r.relative}</span>
                <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#FFF1E5] px-3 py-1.5 text-xs font-semibold text-navy/70">
                  <GoogleG className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Google review</span>
                </span>
              </div>

              <div className="relative mt-5 min-h-[13rem] touch-pan-y sm:min-h-[13.5rem]">
                <AnimatePresence mode="wait" custom={dir} initial={false}>
                  <motion.div
                    key={r.id}
                    custom={dir}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 40, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -40, filter: 'blur(6px)' }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    drag={reviews.length > 1 ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.25}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -60) go(1);
                      else if (info.offset.x > 60) go(-1);
                    }}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    <blockquote className={`whitespace-pre-line font-display text-lg font-medium leading-relaxed text-navy sm:text-[1.2rem] sm:leading-[1.65] ${open ? '' : 'line-clamp-5 sm:line-clamp-4'}`}>
                      “{text}”
                    </blockquote>
                    {long && (
                      <button onClick={() => setOpen((v) => !v)} className="mt-3 text-sm font-semibold text-brand hover:underline">
                        {open ? 'Show less' : 'Read full review'}
                      </button>
                    )}
                    <div className="mt-5 flex items-center gap-3">
                      <Avatar r={r} size="h-11 w-11 text-base" />
                      <div className="min-w-0">
                        {r.authorUrl ? (
                          <a href={r.authorUrl} target="_blank" rel="noopener noreferrer" className="block truncate font-display text-lg font-bold text-navy hover:text-brand">{r.author}</a>
                        ) : (
                          <p className="truncate font-display text-lg font-bold text-navy">{r.author}</p>
                        )}
                        <p className="text-sm text-navy/50">Reviewed on Google</p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* controls */}
              {reviews.length > 1 && (
                <div className="relative mt-6 flex items-center gap-4 border-t border-navy/10 pt-5">
                  <div className="flex -space-x-2 sm:space-x-1.5 sm:-space-x-0">
                    {reviews.map((x, k) => (
                      <button
                        key={x.id}
                        onClick={() => go(k > i ? 1 : -1, k)}
                        aria-label={`Show review by ${x.author}`}
                        title={x.author}
                        className={`relative rounded-full transition-all duration-300 ${k === i ? 'z-10 scale-110' : 'opacity-50 grayscale hover:opacity-100 hover:grayscale-0'}`}
                      >
                        <Avatar r={x} size="h-9 w-9 text-sm" ring={k === i ? 'ring-2 ring-brand ring-offset-2' : 'ring-2 ring-white'} />
                      </button>
                    ))}
                  </div>
                  <span className="ml-auto hidden whitespace-nowrap font-display text-sm font-bold tabular-nums text-navy/40 sm:inline">
                    <span className="text-navy">{String(i + 1).padStart(2, '0')}</span> / {String(reviews.length).padStart(2, '0')}
                  </span>
                  <div className="ml-auto flex gap-2 sm:ml-0">
                    <button onClick={() => go(-1)} aria-label="Previous review" className="grid h-11 w-11 place-items-center rounded-full border border-navy/15 text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white">
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button onClick={() => go(1)} aria-label="Next review" className="grid h-11 w-11 place-items-center rounded-full bg-brand text-white shadow-[0_10px_24px_-8px_rgba(252,110,8,.7)] transition-transform hover:scale-105">
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                  {/* progress */}
                  <span className="absolute -top-px left-0 right-0 h-0.5 overflow-hidden">
                    <motion.span
                      key={`${i}-${running}`}
                      className="block h-full bg-brand"
                      initial={{ width: running ? '0%' : '100%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: running ? DURATION / 1000 : 0, ease: 'linear' }}
                    />
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {data.source !== 'snapshot' && (
        <p className="container relative mt-10 flex items-center justify-center gap-1.5 text-xs text-navy/50">
          Reviews from <GoogleG className="h-3.5 w-3.5" /> Google · updated automatically
        </p>
      )}
    </section>
  );
}
