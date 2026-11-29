import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import type { Service } from '@/lib/site';
import { site } from '@/lib/site';
import Reveal from './Reveal';

export function SectionHeading({ eyebrow, title, intro, align = 'left', light = false }: { eyebrow: string; title: React.ReactNode; intro?: string; align?: 'left' | 'center'; light?: boolean }) {
  return (
    <Reveal className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <span className={`eyebrow ${align === 'center' ? 'justify-center' : ''}`}>{eyebrow}</span>
      <h2 className={`h-section mt-4 [text-wrap:balance] ${light ? '!text-white' : ''}`}>{title}</h2>
      {intro && <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-white/70' : 'text-navy/65'}`}>{intro}</p>}
    </Reveal>
  );
}

export function ServiceCard({ s, index = 0 }: { s: Service; index?: number }) {
  return (
    <Reveal delay={(index % 4) * 0.06}>
      <a href="#quote" className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-navy shadow-card sm:aspect-[4/5] sm:rounded-3xl">
        <Image src={s.image} alt={s.name} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/40 to-transparent" />
        <span className="shine" />
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
          <h3 className="font-display text-lg font-bold leading-tight text-white sm:text-2xl">{s.name}</h3>
          <p className="mt-2 line-clamp-2 hidden text-sm text-white/75 sm:block">{s.short}</p>
          <span className="mt-2 inline-flex sm:mt-4 items-center gap-1.5 text-sm font-semibold text-brand">
            Get a quote <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
        <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full sm:right-4 sm:top-4 sm:h-10 sm:w-10 border border-white/25 bg-white/10 text-white backdrop-blur transition-colors group-hover:bg-brand group-hover:border-brand">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </a>
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: React.ReactNode; intro?: string; image?: string }) {
  return (
    <section className="relative overflow-hidden bg-navy">
      {image && (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/40" />
        </>
      )}
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
      <div className="container relative py-20 sm:py-28">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-6xl">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">{intro}</p>}
        </Reveal>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="container py-20 sm:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-14 sm:px-14 sm:py-16">
          <Image src="/projects/window-6.jpg" alt="" fill sizes="100vw" className="object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/60" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand/30 blur-3xl" />
          <div className="relative flex flex-col items-start gap-8 xl:flex-row xl:items-center xl:justify-between">
            <div className="max-w-xl">
              <span className="eyebrow">Broken glass right now?</span>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                We&apos;re on the way — <span className="text-brand">day or night.</span>
              </h2>
              <p className="mt-4 text-lg text-white/70">24/7 emergency call-outs and same-day response for homes and businesses across Sydney.</p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 whitespace-nowrap sm:w-auto sm:flex-row">
              <a href={site.phoneHref} className="btn-primary !py-4 text-base">
                <Phone className="h-5 w-5" /> {site.phone}
              </a>
              <a href="#quote" className="btn-ghost !py-4 text-base">
                Get a free quote
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
