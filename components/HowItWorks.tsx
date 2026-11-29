'use client';

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Camera, Clock, FileCheck2, Phone, ShieldCheck, Wrench } from 'lucide-react';
import { useRef } from 'react';
import { site } from '@/lib/site';

const steps = [
  {
    icon: Camera,
    title: 'Call or send photos',
    text: 'Ring us any time, or send a few photos and rough measurements through the quote form.',
    chip: { icon: Phone, label: '24/7 by phone' },
  },
  {
    icon: FileCheck2,
    title: 'Get a free quote',
    text: 'We confirm the right glass, a clear price and a time that suits you — no obligation.',
    chip: { icon: Clock, label: 'Reply within 24 hrs' },
  },
  {
    icon: Wrench,
    title: 'Fixed and fitted',
    text: 'Our glaziers make it safe, then repair or install with quality materials and a tidy finish.',
    chip: { icon: ShieldCheck, label: 'Same-day for urgent jobs' },
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  const width = useTransform(progress, [0, 1], ['0%', '100%']);
  const height = useTransform(progress, [0, 1], ['0%', '100%']);

  return (
    <div className="container mt-20 sm:mt-24">
      <div ref={ref} className="relative overflow-hidden rounded-[2.25rem] bg-navy px-5 py-12 text-white sm:px-10 sm:py-16 lg:px-14">
        {/* atmosphere */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand/25 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-sky-400/10 blur-[120px]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]" />

        {/* header */}
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <span className="eyebrow">How it works</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight [text-wrap:balance] sm:text-4xl lg:text-5xl">
              From broken glass to <span className="text-brand">good as new</span> in three steps.
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#quote" className="btn-primary group">
              Start step 1 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href={site.phoneHref} className="btn-ghost">
              <Phone className="h-4 w-4 text-brand" /> {site.phone}
            </a>
          </div>
        </div>

        {/* steps */}
        <ol className="relative mt-12 grid gap-5 sm:mt-14 lg:grid-cols-3 lg:gap-6">
          {/* horizontal connector (desktop) */}
          <div className="pointer-events-none absolute left-[12%] right-[12%] top-[52px] hidden h-[3px] rounded-full bg-white/10 lg:block" aria-hidden>
            <motion.div className="relative h-full rounded-full bg-gradient-to-r from-brand to-[#FFB37A]" style={{ width: reduce ? '100%' : width }}>
              <span className="absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[#FFB37A] shadow-[0_0_16px_4px_rgba(252,110,8,.7)]" />
            </motion.div>
          </div>
          {/* vertical connector (mobile/tablet) */}
          <div className="pointer-events-none absolute bottom-10 left-[43px] top-10 w-[3px] rounded-full bg-white/10 sm:left-[51px] lg:hidden" aria-hidden>
            <motion.div className="w-full rounded-full bg-gradient-to-b from-brand to-[#FFB37A]" style={{ height: reduce ? '100%' : height }} />
          </div>

          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={reduce ? false : { y: 28 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative"
            >
              <div className="relative flex h-full gap-5 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0A2244] p-5 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/50 hover:bg-[#0D294F] hover:shadow-[0_30px_60px_-30px_rgba(252,110,8,.55)] sm:p-7 lg:flex-col">
                {/* big outlined number */}
                <span
                  className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[7.5rem] font-black leading-none text-transparent opacity-40 transition-all duration-500 [-webkit-text-stroke:1.5px_rgba(255,255,255,.18)] group-hover:opacity-100 group-hover:[-webkit-text-stroke:1.5px_rgba(252,110,8,.6)] sm:text-[9rem]"
                  aria-hidden
                >
                  0{i + 1}
                </span>

                {/* icon */}
                <div className="relative z-10 shrink-0 self-start">
                  <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-[#FF9A52] text-white shadow-[0_12px_28px_-8px_rgba(252,110,8,.8)] ring-4 ring-navy transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 sm:h-14 sm:w-14">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-white text-[11px] font-black text-navy ring-2 ring-navy">{i + 1}</span>
                </div>

                <div className="relative z-10 min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Step {i + 1}</p>
                  <h3 className="mt-1.5 font-display text-xl font-bold sm:text-2xl">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/65">{s.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.06] px-3.5 py-1.5 text-xs font-semibold text-white/85 transition-colors group-hover:border-brand/40 group-hover:text-white">
                    <s.chip.icon className="h-3.5 w-3.5 text-brand" /> {s.chip.label}
                  </span>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
