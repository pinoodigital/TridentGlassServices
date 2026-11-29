import Image from 'next/image';
import { ArrowRight, Award, Building2, Camera, ChevronDown, Clock, FileCheck2, Gem, Mail, MapPin, Phone, ShieldCheck, Tag, Wrench } from 'lucide-react';
import Hero from '@/components/Hero';
import StatsBar from '@/components/StatsBar';
import ServicesExplorer from '@/components/ServicesExplorer';
import LocationsSection from '@/components/LocationsSection';
import Newsletter from '@/components/Newsletter';
import Reveal from '@/components/Reveal';
import ProjectGallery from '@/components/ProjectGallery';
import QuoteForm from '@/components/QuoteForm';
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

const reasons = [
  { icon: Clock, title: '24/7 fast response', text: 'Emergency call-outs day or night, with same-day response to make broken glass safe.' },
  { icon: Gem, title: 'Premium materials', text: 'Quality glass and hardware chosen to suit the job — built to last.' },
  { icon: Tag, title: 'Free, clear quotes', text: 'Upfront, no-obligation pricing. Seniors discounts available.' },
  { icon: ShieldCheck, title: 'Accredited & trusted', text: `AGWA member #${site.agwa} and an NSW Government supplier.` },
];

const steps = [
  { icon: Camera, title: 'Call or send photos', text: 'Ring us 24/7 or send photos and measurements through the quote form.' },
  { icon: FileCheck2, title: 'Get a free quote', text: 'We confirm the glass, the price and a time that suits you.' },
  { icon: Wrench, title: 'Fixed and fitted', text: 'Our glaziers make it safe, then repair or install with a tidy finish.' },
];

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
        <div className="container grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-card sm:aspect-[16/11] lg:aspect-[4/5]">
              <Image src="/projects/partition-8.jpg" alt="Frameless glass office partition by Trident Glass" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 right-4 rounded-3xl bg-white p-6 shadow-card sm:-right-6">
              <p className="font-display text-5xl font-black text-navy">{site.years}</p>
              <p className="mt-1 text-sm font-medium text-navy/60">years glazing Sydney<br />homes &amp; businesses</p>
            </div>
            <div className="absolute -left-3 top-8 flex items-center gap-3 rounded-2xl bg-navy px-4 py-3 text-white shadow-card sm:-left-6">
              <Award className="h-6 w-6 text-brand" />
              <div><p className="text-sm font-bold">AGWA Member</p><p className="text-xs text-white/60">#{site.agwa}</p></div>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Why Trident" title={<>Glass experts <span className="text-brand">you can trust.</span></>} intro="Property managers, businesses and homeowners across Sydney call us because we turn up fast and do the job right." />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <Reveal key={r.title} delay={i * 0.06}>
                  <div className="glow-border lift group h-full rounded-3xl bg-white p-6 shadow-card">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-brand group-hover:text-white"><r.icon className="h-6 w-6" /></span>
                    <h3 className="mt-4 font-display text-lg font-bold text-navy">{r.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-navy/65">{r.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Process */}
        <div className="container mt-20">
          <Reveal>
            <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-navy/45">How it works</p>
          </Reveal>
          <ol className="relative mt-10 grid gap-6 md:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-8 hidden h-0.5 bg-gradient-to-r from-brand/0 via-brand/50 to-brand/0 md:block" aria-hidden />
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.12}>
                <li className="group relative text-center">
                  <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-navy text-white shadow-card transition-all duration-300 group-hover:-translate-y-1 group-hover:rotate-3 group-hover:bg-brand">
                    <s.icon className="h-7 w-7" />
                    <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-brand text-xs font-bold">{i + 1}</span>
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-navy">{s.title}</h3>
                  <p className="mx-auto mt-2 max-w-xs text-navy/65">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="container scroll-mt-20 py-20 sm:py-28">
        <SectionHeading eyebrow="Recent work" title={<>Real jobs. <span className="text-brand">Real results.</span></>} intro="A look at recent glazing work by our team around Sydney. Tap any photo to view it full size." />
        <div className="mt-10">
          <ProjectGallery items={projects} limit={9} />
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
              <Reveal key={c} delay={i * 0.08}>
                <div className="lift group relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl border border-navy/10 bg-sand font-display text-2xl font-black tracking-tight text-navy/40 hover:border-brand/40 hover:bg-white hover:text-navy sm:text-4xl">
                  <span className="shine" />
                  {c}
                </div>
              </Reveal>
            ))}
            <Reveal className="col-span-3">
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 rounded-3xl bg-navy px-6 py-5 text-sm text-white/75">
                <span className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-brand" /> AGWA Member #{site.agwa}</span>
                <span className="flex items-center gap-2"><Award className="h-5 w-5 text-brand" /> NSW Government Supplier</span>
                <span className="flex items-center gap-2"><Clock className="h-5 w-5 text-brand" /> 24/7 emergency response</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <LocationsSection />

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
