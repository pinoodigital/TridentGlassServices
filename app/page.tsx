import Image from 'next/image';
import { ArrowRight, Award, Building2, ChevronDown, Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import Hero from '@/components/Hero';
import StatsBar from '@/components/StatsBar';
import ServicesExplorer from '@/components/ServicesExplorer';
import LocationsSection from '@/components/LocationsSection';
import Newsletter from '@/components/Newsletter';
import HowItWorks from '@/components/HowItWorks';
import WhyTrident from '@/components/WhyTrident';
import Reveal from '@/components/Reveal';
import ProjectGallery from '@/components/ProjectGallery';
import QuoteForm from '@/components/QuoteForm';
import GoogleReviews from '@/components/GoogleReviews';
import { CtaBand, SectionHeading } from '@/components/ui';
import { clients, faqs, projects, services, site } from '@/lib/site';

function Marquee() {
  const items = services.map((s) => s.name);
  return (
    <div className="relative -rotate-1 overflow-hidden bg-brand py-4 text-white shadow-[0_20px_40px_-20px_rgba(252,110,8,.6)]" aria-hidden>
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-xl font-extrabold hover:[animation-play-state:paused]">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t}
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white/80"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" /></svg>
          </span>
        ))}
      </div>
    </div>
  );
}



export const revalidate = 21600; // refresh Google reviews every 6 hours

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />

      {/* Services */}
      <section id="services" className="container scroll-mt-20 py-20 sm:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Glass solutions"
            title={<>Every kind of glass, <span className="text-brand">one expert team.</span></>}
            intro="Residential and commercial glazing — broken, foggy, scratched or outdated glass, repaired or replaced properly."
          />
          <Reveal>
            <div className="flex items-center gap-3 rounded-2xl border border-navy/10 bg-white px-5 py-4 shadow-card">
              <span className="font-display text-4xl font-black text-brand">{services.length}</span>
              <span className="text-sm font-semibold leading-tight text-navy/70">glass services<br />for homes &amp; businesses</span>
            </div>
          </Reveal>
        </div>
        <div className="mt-10">
          <ServicesExplorer />
        </div>
      </section>

      {/* Why us */}
      <section id="why-us" className="relative scroll-mt-20 overflow-hidden bg-sand py-20 sm:py-28">
        <WhyTrident />

        <HowItWorks />
      </section>

      {/* Projects */}
      <section id="projects" className="relative scroll-mt-20 overflow-hidden bg-navy-900 py-20 sm:py-28">
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-brand/15 blur-[120px]" />
        <div className="container relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading light eyebrow="Recent work" title={<>Real jobs. <span className="text-brand">Real results.</span></>} intro="Recent glazing work by our team around Sydney. Tap a photo to see it full size." />
          <Reveal>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur">
              <span className="font-display text-4xl font-black text-brand">{projects.length}</span>
              <span className="text-sm font-semibold leading-tight text-white/70">recent projects<br />across Sydney</span>
            </div>
          </Reveal>
        </div>
        <div className="relative mt-10">
          <ProjectGallery items={projects} />
        </div>
      </section>

      <Marquee />

      {/* Commercial */}
      <section className="container py-20 sm:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Commercial" title="Trusted by leading commercial property names." intro="Offices, shopfronts, strata and managed properties — with fast make-safe when it matters." />
            <Reveal delay={0.1}>
              <a href="#quote" className="btn-dark mt-8"><Building2 className="h-4 w-4" /> Commercial enquiry</a>
            </Reveal>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:col-span-7">
            {clients.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.08}>
                <div className="lift group relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl border border-navy/10 bg-white px-4 hover:border-brand/40 hover:shadow-card sm:px-8">
                  <span className="shine" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.logo}
                    alt={c.name}
                    loading="lazy"
                    className={`${c.h} w-auto max-w-full object-contain transition lg:opacity-60 lg:grayscale duration-500 group-hover:scale-105 lg:group-hover:opacity-100 lg:group-hover:grayscale-0`}
                  />
                </div>
              </Reveal>
            ))}
            <Reveal className="col-span-3">
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 rounded-3xl bg-navy px-6 py-5 text-sm text-white/75">
                <span className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-brand" /> AGWA Member #{site.agwa}</span>
                <a href={site.nswSupplierUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 underline-offset-4 transition-colors hover:text-white hover:underline"><Award className="h-5 w-5 text-brand" /> NSW Government Supplier</a>
                <span className="flex items-center gap-2"><Clock className="h-5 w-5 text-brand" /> 24/7 emergency response</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <LocationsSection />

      <GoogleReviews />

      {/* FAQ + quote */}
      <section id="quote" className="scroll-mt-20 bg-sand py-20 sm:py-28">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Questions" title="Good to know." />
            <div className="mt-8 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl bg-white p-5 shadow-card ring-1 ring-transparent transition-all duration-300 hover:ring-brand/30 open:ring-brand/30 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-navy transition-colors group-hover:text-brand">
                    {f.q}
                    <ChevronDown className="h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 leading-relaxed text-navy/65">{f.a}</p>
                </details>
              ))}
            </div>
            <div className="mt-8 grid gap-3">
              {[
                { icon: Phone, label: 'Call 24/7', value: site.phone, href: site.phoneHref },
                { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
                { icon: MapPin, label: 'Visit', value: site.address, href: site.mapHref },
              ].map((c) => (
                <a key={c.label} href={c.href} target={c.icon === MapPin ? '_blank' : undefined} rel="noreferrer" className="group flex items-center gap-4 rounded-2xl border border-navy/10 p-4 transition-all duration-300 hover:translate-x-1 hover:border-brand/50 hover:bg-white hover:shadow-card">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-brand"><c.icon className="h-5 w-5" /></span>
                  <span className="min-w-0"><span className="block text-xs font-semibold uppercase tracking-widest text-navy/45">{c.label}</span><span className="block break-words font-semibold text-navy">{c.value}</span></span>
                </a>
              ))}
            </div>
          </div>
          <Reveal className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[2rem] bg-navy p-6 shadow-glass sm:p-10">
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl" />
              <div className="relative">
                <span className="eyebrow">Free quote</span>
                <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">Tell us about your job.</h2>
                <p className="mb-8 mt-2 text-white/60">We usually respond within 24 hours — or call {site.phone} any time.</p>
                <QuoteForm dark />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Newsletter />
      <CtaBand />
    </>
  );
}
