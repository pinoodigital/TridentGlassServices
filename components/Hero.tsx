'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Award, ChevronLeft, ChevronRight, Clock, DoorOpen, MapPin, Phone, ShieldCheck, ShowerHead, Star, Store, Waves, Wrench, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { holiday, site } from '@/lib/site';

const words = ['glass repairs', 'shower screens', 'sliding doors', 'pool fencing', 'shopfronts', 'partitions'];
const stack = [
  { src: '/projects/sliding-door-blacktown.jpg', label: 'Sliding glass door', place: 'Blacktown' },
  { src: '/projects/shower-3.jpg', label: 'Corner shower screen', place: 'Sydney' },
  { src: '/projects/partition-8.jpg', label: 'Office partition', place: 'Sydney' },
  { src: '/projects/pool-4.jpg', label: 'Glass pool fencing', place: 'Sydney' },
];
const quick = [
  { label: 'Glass repair', service: 'Glass Repairs', icon: Wrench },
  { label: 'Shower screen', service: 'Shower Screens', icon: ShowerHead },
  { label: 'Sliding door', service: 'Sliding Glass Doors', icon: DoorOpen },
  { label: 'Pool fence', service: 'Pool Fencing', icon: Waves },
  { label: 'Shopfront', service: 'Shop Fronts', icon: Store },
];
const STACK_MS = 4200;

// Deterministic snowflakes (same on server and client)
const flakes = Array.from({ length: 30 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 2 + ((i * 7) % 3),
  delay: (i * 1.3) % 12,
  dur: 11 + ((i * 5) % 9),
  drift: ((i % 5) - 2) * 18,
}));

export default function Hero() {
  const reduce = useReducedMotion();
  const [word, setWord] = useState(0);
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false);
  const [pick, setPick] = useState(0);
  const [urgent, setUrgent] = useState(false);
  const [suburb, setSuburb] = useState('');

  useEffect(() => {
    if (reduce) return;
    const b = setInterval(() => setWord((w) => (w + 1) % words.length), 2400);
    return () => clearInterval(b);
  }, [reduce]);
  useEffect(() => {
    if (reduce || paused) return;
    const c = setTimeout(() => setFront((f) => (f + 1) % stack.length), STACK_MS);
    return () => clearTimeout(c);
  }, [front, paused, reduce]);

  const order = stack.map((_, i) => (front + i) % stack.length);

  // pointer parallax for the photo stack
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 18 });

  function startQuote(e: React.FormEvent) {
    e.preventDefault();
    const q = quick[pick];
    window.dispatchEvent(new CustomEvent('tg:prefill', { detail: { service: q.service, suburb } }));
    document.getElementById('quote')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }

  return (
    <section
      className="relative isolate overflow-hidden bg-navy-900 pt-[76px]"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      {/* Background: the current project photo, softened */}
      <div className="absolute inset-0 -z-20">
        <AnimatePresence initial={false}>
          <motion.div key={front} className="absolute inset-0" initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1.02 }} exit={{ opacity: 0 }} transition={{ opacity: { duration: 1.4 }, scale: { duration: 6, ease: 'linear' } }}>
            <Image src={stack[front].src} alt="" fill priority={front === 0} sizes="100vw" className="scale-110 object-cover blur-[6px]" />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,#000E22_0%,rgba(0,14,34,.96)_42%,rgba(0,23,54,.82)_70%,rgba(0,23,54,.7)_100%)]" />
      <div className="absolute -left-40 top-1/4 -z-10 h-[34rem] w-[34rem] rounded-full bg-brand/20 blur-[140px]" />
      <div className="absolute -right-20 bottom-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-sky-500/10 blur-[120px]" />
      <div className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_30%_45%,black,transparent_70%)]" />

      {holiday.enabled && !reduce && (
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
          {flakes.map((f, i) => (
            <span key={i} className="snowflake absolute -top-4 rounded-full bg-white/60" style={{ left: `${f.left}%`, width: f.size, height: f.size, animationDelay: `${f.delay}s`, animationDuration: `${f.dur}s`, ['--drift' as string]: `${f.drift}px` }} />
          ))}
        </div>
      )}

      <div className="container grid items-center gap-12 pb-32 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-40 lg:pt-20">
        {/* Left */}
        <div className="lg:col-span-7">
          <motion.div initial={reduce ? false : { y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }} className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.06] py-1.5 pl-1.5 pr-4 text-sm text-white/85 backdrop-blur">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-bold text-emerald-300">
                <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
                On call now
              </span>
              Sydney&apos;s premier glazier
            </span>
          </motion.div>

          <h1 className="mt-6 font-display text-[2.15rem] font-black leading-[1.03] tracking-tight text-white min-[400px]:text-[2.6rem] sm:text-6xl xl:text-[4.4rem]">
            Expert glaziers&nbsp;for
            <span className="relative mt-1 block h-[1.15em] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={word}
                  className="absolute left-0 top-0 whitespace-nowrap bg-gradient-to-r from-brand via-[#FF8F3D] to-[#FFC08F] bg-clip-text text-transparent"
                  initial={{ y: '100%', opacity: 0, filter: 'blur(6px)' }}
                  animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: '-100%', opacity: 0, filter: 'blur(6px)' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  {words[word]}.
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
            Emergency repairs day or night, same-day fixes and custom installations for homes and businesses across Sydney.
          </p>

          {/* Quick quote panel */}
          <motion.form
            onSubmit={startQuote}
            initial={reduce ? false : { y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mt-8 max-w-xl overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/[.07] p-4 shadow-[0_30px_60px_-30px_rgba(0,0,0,.8)] backdrop-blur-xl sm:p-5"
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-white">What do you need fixed or fitted?</p>
              <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-white/75">
                <span className={`relative h-5 w-9 rounded-full transition-colors ${urgent ? 'bg-red-500' : 'bg-white/20'}`}>
                  <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${urgent ? 'left-[18px]' : 'left-0.5'}`} />
                </span>
                <input type="checkbox" className="sr-only" checked={urgent} onChange={(e) => setUrgent(e.target.checked)} />
                Urgent
              </label>
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Service">
              {quick.map((q, i) => (
                <button
                  key={q.label}
                  type="button"
                  role="radio"
                  aria-checked={pick === i}
                  onClick={() => setPick(i)}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                    pick === i ? 'text-navy' : 'bg-white/[.08] text-white/80 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {pick === i && <motion.span layoutId="hero-pick" className="absolute inset-0 rounded-full bg-white" transition={{ type: 'spring', stiffness: 450, damping: 32 }} />}
                  <q.icon className={`relative h-4 w-4 ${pick === i ? 'text-brand' : ''}`} />
                  <span className="relative">{q.label}</span>
                </button>
              ))}
            </div>

            <AnimatePresence initial={false}>
              {urgent ? (
                <motion.div key="urgent" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <a href={site.phoneHref} className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-red-500 px-4 py-3.5 font-semibold text-white transition-colors hover:bg-red-600">
                    <span className="flex items-center gap-2"><Zap className="h-5 w-5" /> Broken glass? Call now — 24/7</span>
                    <span className="flex items-center gap-1.5 whitespace-nowrap"><Phone className="h-4 w-4" />{site.phone}</span>
                  </a>
                </motion.div>
              ) : (
                <motion.div key="normal" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <label className="relative flex-1">
                      <span className="sr-only">Your suburb</span>
                      <MapPin className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
                      <input
                        id="hero-suburb"
                        value={suburb}
                        onChange={(e) => setSuburb(e.target.value)}
                        placeholder="Your suburb"
                        className="w-full rounded-full border border-white/15 bg-navy-900/40 py-3.5 pl-11 pr-4 text-[15px] text-white outline-none placeholder:text-white/40 focus:border-brand focus:ring-4 focus:ring-brand/20"
                      />
                    </label>
                    <button type="submit" className="btn-primary group !py-3.5">
                      Get my free quote <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>

          <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/70">
            <li className="flex items-center gap-2">
              <span className="flex">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-brand text-brand" />)}</span>
              <span className="font-semibold text-white">{site.rating}</span> rated
            </li>
            <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand" /> AGWA member</li>
            <li className="flex items-center gap-2"><Award className="h-4 w-4 text-brand" /> NSW Government supplier</li>
            <li className="hidden items-center gap-2 sm:flex"><Phone className="h-4 w-4 text-brand" /> <a href={site.phoneHref} className="font-semibold text-white hover:text-brand">{site.phone}</a></li>
          </ul>
        </div>

        {/* Right: framed photo stack */}
        <div className="relative z-10 hidden h-[560px] lg:col-span-5 lg:block" style={{ perspective: 1200 }} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <motion.div className="absolute inset-0" style={{ rotateX: rx, rotateY: ry }}>
            {[...order.map((idx, pos) => ({ idx, pos }))].reverse().map(({ idx, pos }) => {
              const s = stack[idx];
              const isFront = pos === 0;
              return (
                <motion.figure
                  key={s.src}
                  className="absolute left-1/2 top-1/2 -ml-[175px] -mt-[235px] h-[470px] w-[340px] rounded-[2rem] bg-white/10 p-2.5 shadow-[0_40px_90px_-25px_rgba(0,0,0,.8)] ring-1 ring-white/25 backdrop-blur-md"
                  style={{ zIndex: 10 - pos }}
                  initial={false}
                  animate={{ x: pos * 44, y: pos * -20, rotate: pos * 5, scale: 1 - pos * 0.07, opacity: pos > 2 ? 0 : 1, filter: `brightness(${1 - pos * 0.15})` }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-navy">
                    <Image src={s.src} alt={s.label} fill sizes="340px" className="object-cover" loading="eager" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-transparent to-transparent" />
                    {isFront && <span className="absolute inset-y-0 -left-1/2 w-1/2 animate-shine bg-gradient-to-r from-transparent via-white/25 to-transparent" />}
                    {isFront && (
                      <span className="absolute left-4 top-4 rounded-full bg-navy-900/60 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur">Recent project</span>
                    )}
                    <figcaption className="absolute inset-x-0 bottom-0 p-5">
                      <p className="font-display text-xl font-bold text-white">{s.label}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-white/75"><MapPin className="h-3.5 w-3.5 text-brand" /> {s.place}</p>
                      {isFront && (
                        <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/20">
                          <motion.div key={front + (paused ? '-p' : '')} className="h-full rounded-full bg-brand" initial={{ width: '0%' }} animate={{ width: paused ? '0%' : '100%' }} transition={{ duration: paused ? 0 : STACK_MS / 1000, ease: 'linear' }} />
                        </div>
                      )}
                    </figcaption>
                  </div>
                </motion.figure>
              );
            })}
          </motion.div>

          {/* stack controls */}
          <div className="absolute -bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/15 bg-navy-900/60 p-1.5 backdrop-blur">
            <button onClick={() => setFront((f) => (f - 1 + stack.length) % stack.length)} className="grid h-8 w-8 place-items-center rounded-full text-white/80 transition-colors hover:bg-white hover:text-navy" aria-label="Previous project">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-1.5">
              {stack.map((_, i) => (
                <button key={i} onClick={() => setFront(i)} aria-label={`Show project ${i + 1}`} className={`h-1.5 rounded-full transition-all duration-500 ${i === front ? 'w-6 bg-brand' : 'w-1.5 bg-white/40 hover:bg-white/70'}`} />
              ))}
            </div>
            <button onClick={() => setFront((f) => (f + 1) % stack.length)} className="grid h-8 w-8 place-items-center rounded-full text-white/80 transition-colors hover:bg-white hover:text-navy" aria-label="Next project">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <motion.div className="glass absolute -left-12 top-[42%] z-20 flex items-center gap-3 rounded-2xl px-4 py-3 text-white shadow-glass" animate={reduce ? undefined : { y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand"><Clock className="h-5 w-5" /></span>
            <div>
              <p className="text-sm font-bold">Same-day response</p>
              <p className="text-xs text-white/65">Emergency call-outs 24/7</p>
            </div>
          </motion.div>
          <motion.div className="glass absolute -right-4 top-2 z-20 flex items-center gap-3 rounded-2xl px-4 py-3 text-white shadow-glass" animate={reduce ? undefined : { y: [0, 10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}>
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-navy"><MapPin className="h-5 w-5" /></span>
            <div>
              <p className="text-sm font-bold">{site.suburbsCount} suburbs</p>
              <p className="text-xs text-white/65">Sydney &amp; Perth</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
