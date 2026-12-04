import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, BadgeCheck, Check, ChevronRight, Clock, MapPin, Navigation, Phone, Plus, ShieldCheck } from 'lucide-react';
import LocationMap from '@/components/LocationMap';
import GoogleReviews from '@/components/GoogleReviews';
import Reveal from '@/components/Reveal';
import RequestForm from '@/components/RequestForm';
import { CtaBand, PageHero, SectionHeading } from '@/components/ui';
import { iconFor } from '@/lib/serviceIcons';
import { hq, kmBetween, locationHref, locations, serviceHref, services, site } from '@/lib/site';

export const revalidate = 21600; // refresh Google reviews every 6 hours

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map((l) => ({ location: l.slug }));
}

const heroImages = ['/projects/window-6.jpg', '/projects/sliding-door-blacktown.jpg', '/projects/shower-3.jpg', '/projects/partition-7.jpg', '/projects/pool-4.jpg', '/projects/window-2.jpg', '/projects/door-repair-8.jpg', '/projects/partition-8.jpg'];

function get(slug: string) {
  const i = locations.findIndex((l) => l.slug === slug);
  if (i < 0) return null;
  const loc = locations[i];
  const isPerth = loc.city === 'Perth';
  const km = Math.round(kmBetween(hq, loc));
  const nearby = isPerth
    ? []
    : locations
        .filter((l) => l.city === 'Sydney' && l.slug !== loc.slug)
        .map((l) => ({ l, d: kmBetween(loc, l) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, 6)
        .map(({ l, d }) => ({ ...l, km: Math.max(1, Math.round(d)) }));
  return { loc, isPerth, km, nearby, image: heroImages[i % heroImages.length] };
}

export async function generateMetadata({ params }: { params: Promise<{ location: string }> }): Promise<Metadata> {
  const { location } = await params;
  const d = get(location);
  if (!d) return {};
  const where = d.isPerth ? 'Perth' : `${d.loc.name} NSW`;
  const title = `Glass Repairs & Replacement ${d.loc.name} | 24/7 Glazier`;
  const description = `Glass repairs, replacement and installation in ${where} — shower screens, windows, sliding doors, splashbacks, pool fencing and more. 24/7 emergency call-outs and free quotes.`;
  return { title, description, alternates: { canonical: `/${d.loc.slug}` }, openGraph: { title, description, images: [d.image] } };
}

export default async function LocationPage({ params }: { params: Promise<{ location: string }> }) {
  const { location } = await params;
  const d = get(location);
  if (!d) notFound();
  const { loc, isPerth, km, nearby, image } = d;

  const facts = [
    isPerth
      ? { icon: MapPin, value: 'Perth', label: 'coverage zone' }
      : loc.name === 'Seven Hills'
        ? { icon: MapPin, value: 'Home base', label: 'our Seven Hills workshop' }
        : { icon: Navigation, value: `~${km} km`, label: 'from our Seven Hills workshop' },
    { icon: Clock, value: '24/7', label: 'emergency call-outs' },
    { icon: BadgeCheck, value: String(services.length), label: 'glass services' },
    { icon: ShieldCheck, value: site.years, label: 'years experience' },
  ];

  const faqs = [
    { q: `Do you offer glass repairs in ${loc.name}?`, a: `Yes. ${loc.name} is part of our ${isPerth ? 'Perth coverage zone' : `${loc.region} service area`}. We repair, replace and install glass for homes and businesses, with 24/7 emergency call-outs.` },
    { q: `How fast can a glazier get to ${loc.name}?`, a: isPerth ? 'Call us and we will confirm the earliest time we can attend. Emergency call-outs are available 24/7.' : `We aim for same-day response for urgent jobs${loc.name === 'Seven Hills' ? ' — our workshop is right here in Seven Hills.' : `, and our Seven Hills workshop is about ${km} km away.`} Call ${site.phone} any time.` },
    { q: `Is the quote free?`, a: 'Yes. We measure on site and give you a free, fixed written quote before any work starts. Seniors discounts are available.' },
    { q: `What glass work do you do in ${loc.name}?`, a: `All ${services.length} of our services — including glass repairs and replacement, shower screens, sliding doors, windows, double glazing, splashbacks, mirrors, office partitions, shopfronts and pool fencing.` },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: site.legalName,
      telephone: site.phone,
      url: `${site.url}/${loc.slug}`,
      image: `${site.url}${image}`,
      address: { '@type': 'PostalAddress', streetAddress: 'Unit 7, 3 Tollis Place', addressLocality: 'Seven Hills', addressRegion: 'NSW', postalCode: '2147', addressCountry: 'AU' },
      areaServed: { '@type': 'Place', name: isPerth ? 'Perth WA' : `${loc.name} NSW` },
      openingHours: 'Mo-Su 00:00-23:59',
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        eyebrow={loc.region}
        title={<>Glass repairs &amp; replacement in <span className="text-brand">{loc.name}.</span></>}
        intro={`Local, licensed glaziers for homes and businesses in ${loc.name}${isPerth ? ' and surrounding suburbs' : ' and nearby suburbs'} — from broken windows and sliding doors to shower screens, splashbacks and shopfronts.`}
        image={image}
        crumbs={
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-sm text-navy/50">
            <Link href="/" className="hover:text-brand">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/service-areas" className="hover:text-brand">Service areas</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-navy">{loc.name}</span>
          </nav>
        }
      >
        <ul className="mt-7 flex flex-wrap gap-2">
          {['24/7 emergency call-outs', 'Same-day response', 'Free measure & quote'].map((x) => (
            <li key={x} className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-navy shadow-sm ring-1 ring-navy/5">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-brand text-white"><Check className="h-2.5 w-2.5" /></span>
              {x}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={site.phoneHref} className="btn-primary !py-4"><Phone className="h-4 w-4" /> Call {site.phone}</a>
          <a href="#area-quote" className="btn-outline !py-4">Get a free quote <ArrowRight className="h-4 w-4" /></a>
        </div>
      </PageHero>

      {/* facts strip */}
      <section className="border-y border-navy/10 bg-white">
        <div className="container grid grid-cols-2 divide-navy/10 lg:grid-cols-4 lg:divide-x">
          {facts.map((f) => (
            <div key={f.label} className="flex items-center gap-3 py-5 lg:px-6 lg:first:pl-0">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand"><f.icon className="h-5 w-5" /></span>
              <span className="min-w-0">
                <span className="block font-display text-lg font-extrabold leading-tight text-navy sm:text-xl">{f.value}</span>
                <span className="block text-xs text-navy/55 sm:text-sm">{f.label}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* services */}
      <section className="bg-sand py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow={`Services in ${loc.name}`} title={<>Every glass job, <span className="text-brand">one local team.</span></>} intro={`Choose a service to see options, specs and pricing guidance — all available in ${loc.name}.`} />
          <div className="mt-12 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => {
              const Icon = iconFor(s.slug);
              return (
                <Reveal key={s.slug} delay={(i % 4) * 0.04}>
                  <Link href={serviceHref(s.slug)} className="group flex h-full items-center gap-3 rounded-2xl bg-white p-3.5 shadow-sm ring-1 ring-navy/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card hover:ring-brand/30">
                    <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-navy">
                      <Image src={s.image} alt="" fill sizes="56px" className="object-cover opacity-70 transition-transform duration-500 group-hover:scale-110" />
                      <span className="absolute inset-0 grid place-items-center text-white"><Icon className="h-5 w-5" /></span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[15px] font-bold leading-tight text-navy">{s.name}</span>
                      <span className="mt-0.5 block text-xs text-navy/50">{loc.name}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-navy/25 transition-all group-hover:translate-x-0.5 group-hover:text-brand" />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* map + nearby */}
      <section className="container grid items-stretch gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Coverage" title={isPerth ? <>Our <span className="text-brand">Perth</span> coverage zone.</> : <>{loc.name} &amp; <span className="text-brand">nearby suburbs.</span></>} />
          <p className="mt-5 leading-relaxed text-navy/65">
            {isPerth
              ? 'We cover Perth for glass repairs, replacement and installation. Call us to confirm your suburb and the earliest available time.'
              : loc.name === 'Seven Hills'
                ? 'Our workshop is in Seven Hills, so we can be with you quickly — and we cover surrounding suburbs across Sydney.'
                : `Our glaziers travel from Seven Hills, about ${km} km from ${loc.name}. We also cover these nearby suburbs:`}
          </p>
          {nearby.length > 0 && (
            <ul className="mt-7 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {nearby.map((n) => (
                <li key={n.slug}>
                  <Link href={locationHref(n.slug)} className="group flex items-center gap-3 rounded-2xl border border-navy/10 px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-brand hover:shadow-sm">
                    <MapPin className="h-4 w-4 shrink-0 text-brand" />
                    <span className="flex-1 font-semibold text-navy">{n.name}</span>
                    <span className="text-xs text-navy/45">{n.km} km</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link href="/service-areas" className="mt-6 inline-flex items-center gap-2 font-semibold text-navy/70 transition-all hover:gap-3 hover:text-brand">All service areas <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="relative h-[380px] overflow-hidden rounded-[2rem] bg-[#EAE6DF] shadow-[0_40px_80px_-40px_rgba(0,23,54,.45)] ring-1 ring-navy/10 sm:h-[460px] lg:h-full lg:min-h-[480px]">
            <LocationMap current={loc.name} nearby={nearby.map((n) => n.name)} />
          </div>
        </Reveal>
      </section>

      {/* faq + quote */}
      <section id="area-quote" className="scroll-mt-24 bg-sand py-20 sm:py-24">
        <div className="container grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="FAQs" title={<>Glaziers in <span className="text-brand">{loc.name}.</span></>} />
            <div className="mt-10 grid gap-3">
              {faqs.map((f, i) => (
                <details key={f.q} className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy/5 open:ring-brand/30 sm:p-6" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold text-navy [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand text-brand transition-transform duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white">
                      <Plus className="h-4 w-4" />
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-navy/65">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-[2rem] bg-white p-6 shadow-[0_40px_80px_-40px_rgba(0,23,54,.35)] ring-1 ring-navy/5 sm:p-9">
              <span className="eyebrow">Free quote</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-navy sm:text-3xl">Get a quote in {loc.name}</h2>
              <p className="mt-2 text-navy/60">Free measure and a fixed written quote. Or call <a href={site.phoneHref} className="font-semibold text-brand">{site.phone}</a>, 24/7.</p>
              <div className="mt-6">
                <RequestForm
                  id={`quote-${loc.slug}`}
                  subject={`Quote request (${loc.name})`}
                  submitLabel="Send my request"
                  note="Opens your email app with the details filled in."
                  fields={[
                    { name: 'name', label: 'Name', required: true, autoComplete: 'name', placeholder: 'Your name' },
                    { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel', placeholder: '04xx xxx xxx' },
                    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'you@example.com' },
                    { name: 'service', label: 'Service', type: 'select', options: [...services.map((s) => s.name), 'Not sure yet'] },
                    { name: 'details', label: 'About the job', type: 'textarea', placeholder: `Street or area in ${loc.name}, sizes, what happened…` },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <GoogleReviews above="#F6F4F0" below="#FFFFFF" />

      <CtaBand />
    </>
  );
}
