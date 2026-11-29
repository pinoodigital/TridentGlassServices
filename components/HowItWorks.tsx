'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Camera, FileCheck2, Wrench } from 'lucide-react';

const steps = [
  { icon: Camera, title: 'Call or send photos', text: 'Ring us any time, or send photos through the quote form.' },
  { icon: FileCheck2, title: 'Get a free quote', text: 'The right glass, a clear price and a time that suits you.' },
  { icon: Wrench, title: 'Fixed and fitted', text: 'We make it safe, then repair or install with a tidy finish.' },
];

export default function HowItWorks() {
  const reduce = useReducedMotion();
  return (
    <div className="container mt-16 sm:mt-20">
      <div className="rounded-[2rem] bg-navy px-6 py-10 text-white sm:px-10 lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">How it works</span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              Three simple steps<span className="text-brand">.</span>
            </h2>
          </div>
          <a href="#quote" className="group inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition-colors hover:text-brand">
            Get started <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <ol className="mt-8 grid divide-y divide-white/10 border-t border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={reduce ? false : { y: 16 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group flex gap-4 py-6 md:flex-col md:gap-5 md:px-8 md:py-8 md:first:pl-0 md:last:pr-0"
            >
              <div className="flex items-center gap-4">
                <span className="font-display text-4xl font-black tabular-nums text-brand transition-transform duration-300 group-hover:-translate-y-0.5">0{i + 1}</span>
                <span className="hidden h-px flex-1 bg-white/10 transition-colors duration-300 group-hover:bg-brand/60 md:block" />
                <s.icon className="hidden h-5 w-5 text-white/40 transition-colors duration-300 group-hover:text-brand md:block" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/60">{s.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
