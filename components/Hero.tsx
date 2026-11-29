'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Award, Clock, MapPin, Phone, ShieldCheck, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { holiday, site } from '@/lib/site';

const slides = ['/projects/partition-7.jpg', '/projects/window-6.jpg', '/projects/sliding-door-blacktown.jpg', '/projects/pool-4.jpg'];
const words = ['glass repairs', 'shower screens', 'sliding doors', 'pool fencing', 'shopfronts', 'splashbacks', 'partitions'];
const stack = [
  { src: '/projects/sliding-door-blacktown.jpg', label: 'Sliding doors', place: 'Blacktown' },
  { src: '/projects/shower-3.jpg', label: 'Shower screens', place: 'Sydney' },
  { src: '/projects/partition-8.jpg', label: 'Office partitions', place: 'Sydney' },
  { src: '/projects/pool-4.jpg', label: 'Pool fencing', place: 'Sydney' },
];

// Deterministic snowflakes (same on server and client)
const flakes = Array.from({ length: 36 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 2 + ((i * 7) % 4),
  delay: (i * 1.3) % 12,
  dur: 10 + ((i * 5) % 9),
  drift: ((i % 5) - 2) * 18,
}));

export default function Hero() {
  const reduce = useReducedMotion();
  const [slide, setSlide] = useState(0);
  const [word, setWord] = useState(0);
  const [order, setOrder] = useState([0, 1, 2, 3]);

  useEffect(() => {
    if (reduce) return;
    const a = setInterval(() => setSlide((s) => (s + 1) % slides.length), 6000);
    const b = setInterval(() => setWord((w) => (w + 1) % words.length), 2400);
    const c = setInterval(() => setOrder((o) => [...o.slice(1), o[0]]), 3600);
    return () => [a, b, c].forEach(clearInterval);
  }, [reduce]);

  // pointer parallax for the photo stack
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });

  return (
    <section
      className="relative isolate overflow-hidden bg-navy-900 pt-[76px]"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      {/* Background slideshow */}
      <div className="absolute inset-0 -z-20">
        <AnimatePresence initial={false}>
          <motion.div
            key={slide}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.6 }, scale: { duration: 7.5, ease: 'linear' } }}
          >
            <Image src={slides[slide]} alt="" fill priority={slide === 0} sizes="100vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,#000E22_0%,rgba(0,14,34,.94)_38%,rgba(0,23,54,.72)_70%,rgba(0,23,54,.55)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />
      <div className="absolute -left-40 top-1/4 -z-10 h-[34rem] w-[34rem] animate-pulse rounded-full bg-brand/25 blur-[130px]" />
      <div className="absolute inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_75%)]" />

      {/* Holiday snow */}
      {holiday.enabled && !reduce && (
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
          {flakes.map((f, i) => (
            <span
              key={i}
              className="snowflake absolute -top-4 rounded-full bg-white/70"
              style={{ left: `${f.left}%`, width: f.size, height: f.size, animationDelay: `${f.delay}s`, animationDuration: `${f.dur}s`, ['--drift' as string]: `${f.drift}px` }}
            />
          ))}
        </div>
      )}

      <div className="container grid items-center gap-14 pb-28 pt-14 sm:pt-20 lg:grid-cols-12 lg:pb-36 lg:pt-24">
        <div className="lg:col-span-7">
          <motion.span
            initial={reduce ? false : { y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.06] px-4 py-2 text-sm text-white/85 backdrop-blur"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" />
            </span>
            Sydney&apos;s premier glazier · On call 24/7
          </motion.span>

          <h1 className="mt-7 font-display text-[2.15rem] font-black leading-[1.04] tracking-tight text-white min-[400px]:text-[2.6rem] sm:text-6xl xl:text-[4.6rem]">
            Expert glaziers&nbsp;for
            <span className="relative mt-1 block h-[1.12em] overflow-hidden">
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

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            Emergency glass repairs day or night, same-day fixes and custom installations for homes and businesses across Sydney — done properly, with
            premium materials.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#quote" className="btn-primary group relative overflow-hidden !py-4 text-base">
              <span className="absolute inset-y-0 -left-1/3 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/40 to-transparent" />
              Get a free quote <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a href={site.phoneHref} className="btn-ghost !py-4 text-base">
              <Phone className="h-5 w-5 text-brand" /> {site.phone}
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/70">
            <li className="flex items-center gap-2">
              <span className="flex">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-brand text-brand" />)}</span>
              <span className="font-semibold text-white">{site.rating}</span> rated
            </li>
            <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand" /> AGWA member</li>
            <li className="flex items-center gap-2"><Award className="h-4 w-4 text-brand" /> NSW Government supplier</li>
          </ul>
        </div>

        {/* Photo stack */}
        <div className="relative z-10 hidden h-[520px] lg:col-span-5 lg:block" style={{ perspective: 1200 }}>
          <motion.div className="absolute inset-0" style={{ rotateX: rx, rotateY: ry }}>
            {[...order.map((idx, pos) => ({ idx, pos }))].reverse().map(({ idx, pos }) => {
              const s = stack[idx];
              return (
                <motion.figure
                  key={s.src}
                  className="absolute left-1/2 top-1/2 -ml-[180px] -mt-[220px] h-[440px] w-[330px] overflow-hidden rounded-[2rem] bg-navy shadow-[0_30px_80px_-20px_rgba(0,0,0,.65)] ring-1 ring-white/15"
                  style={{ zIndex: 10 - pos }}
                  initial={false}
                  animate={{
                    x: pos * 46,
                    y: pos * -18,
                                        rotate: pos * 5,
                    scale: 1 - pos * 0.07,
                    opacity: pos > 2 ? 0 : 1,
                    filter: `brightness(${1 - pos * 0.12})`,
                  }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image src={s.src} alt={s.label} fill sizes="330px" className="object-cover" loading="eager" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-transparent to-white/10" />
                  {pos === 0 && <span className="absolute inset-y-0 -left-1/2 w-1/2 animate-shine bg-gradient-to-r from-transparent via-white/25 to-transparent" />}
                  <figcaption className="absolute inset-x-0 bottom-0 p-5">
                    <span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">{s.label}</span>
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-white/75"><MapPin className="h-3.5 w-3.5" /> {s.place}</p>
                  </figcaption>
                </motion.figure>
              );
            })}
          </motion.div>

          <motion.div
            className="glass absolute -left-6 bottom-10 z-20 flex items-center gap-3 rounded-2xl px-4 py-3 text-white shadow-glass"
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand"><Clock className="h-5 w-5" /></span>
            <div>
              <p className="text-sm font-bold">Same-day response</p>
              <p className="text-xs text-white/65">Emergency call-outs 24/7</p>
            </div>
          </motion.div>
          <motion.div
            className="glass absolute -right-4 top-4 z-20 flex items-center gap-3 rounded-2xl px-4 py-3 text-white shadow-glass"
            animate={reduce ? undefined : { y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-navy"><MapPin className="h-5 w-5" /></span>
            <div>
              <p className="text-sm font-bold">{site.suburbsCount} suburbs</p>
              <p className="text-xs text-white/65">Sydney &amp; Perth</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* slide indicators */}
      <div className="absolute bottom-24 left-1/2 hidden -translate-x-1/2 gap-2 lg:flex" aria-hidden>
        {slides.map((_, i) => (
          <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === slide ? 'w-8 bg-brand' : 'w-1.5 bg-white/40'}`} />
        ))}
      </div>
    </section>
  );
}
