import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, BadgeCheck, Camera, Check, ChevronRight, ClipboardCheck, Hammer, Phone, Plus, Ruler } from 'lucide-react';
import GoogleReviews from '@/components/GoogleReviews';
import Reveal from '@/components/Reveal';
import RequestForm from '@/components/RequestForm';
import { CtaBand, PageHero, SectionHeading } from '@/components/ui';
import { serviceDetails } from '@/lib/serviceDetails';
import { iconFor } from '@/lib/serviceIcons';
import { serviceHref, services, site } from '@/lib/site';

export const revalidate = 21600; // refresh Google reviews every 6 hours

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  const d = serviceDetails[slug];
  if (!s || !d) return {};
  return {
    title: d.metaTitle,
    description: d.metaDescription,
    alternates: { canonical: `/services/${slug}` },
    openGraph: { title: d.metaTitle, description: d.metaDescription, images: [s.image] },
  };
}

const process = [
  { icon: Camera, title: 'Call or send a photo', text: 'Tell us what you need — a photo helps us quote faster.' },
  { icon: Ruler, title: 'Free measure', text: 'We visit, measure up and recommend the right glass.' },
  { icon: ClipboardCheck, title: 'Fixed written quote', text: 'Upfront pricing with no hidden extras.' },
  { icon: Hammer, title: 'Installed & guaranteed', text: 'Fitted by our own NSW-licensed glaziers.' },
];

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  const d = serviceDetails[slug];
  if (!s || !d) notFound();
  const Icon = iconFor(s.slug);
  const related = d.related.map((r) => services.find((x) => x.slug === r)).filter((x): x is (typeof services)[number] => Boolean(x));

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.name,
      serviceType: s.name,
      description: d.metaDescription,
      areaServed: { '@type': 'City', name: 'Sydney' },
      provider: { '@type': 'LocalBusiness', name: site.legalName, telephone: site.phone, url: site.url },
      url: `${site.url}/services/${s.slug}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        eyebrow={s.group}
        title={<>{d.headline} <span className="text-brand">{s.name.toLowerCase()}</span> across Sydney.</>}
        intro={s.intro}
        image={s.image}
        crumbs={
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-sm text-navy/50">
            <Link href="/" className="hover:text-brand">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/services" className="hover:text-brand">Services</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-navy">{s.name}</span>
          </nav>
        }
      >
        <ul className="mt-7 grid max-w-xl gap-2.5 sm:grid-cols-2">
          {s.points.map((p) => (
            <li key={p} className="flex items-center gap-2.5 text-[15px] font-medium text-navy/80">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white"><Check className="h-3 w-3" /></span>
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#service-quote" className="btn-primary !py-4">Get a free quote <ArrowRight className="h-4 w-4" /></a>
          <a href={site.phoneHref} className="btn-outline !py-4"><Phone className="h-4 w-4 text-brand" /> {site.phone}</a>
        </div>
        {/* mobile image */}
        <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-3xl lg:hidden">
          <Image src={s.image} alt={s.name} fill priority sizes="100vw" className="object-cover" />
        </div>
      </PageHero>

      {/* types */}
      <section className="bg-sand py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Options" title={d.typesTitle} />
          <div className={`mt-12 grid gap-4 sm:grid-cols-2 ${d.types.length % 3 === 0 || d.types.length === 5 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
            {d.types.map((t, i) => (
              <Reveal key={t.name} delay={(i % 4) * 0.06}>
                <div className="group relative h-full overflow-hidden rounded-3xl bg-white p-6 shadow-card ring-1 ring-navy/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,23,54,.4)] sm:p-7">
                  <span className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-brand/0 transition-colors duration-500 group-hover:bg-brand/10" />
                  <span className="font-display text-sm font-bold tabular-nums text-brand">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 font-display text-xl font-bold leading-tight text-navy">{t.name}</h3>
                  <p className="mt-2.5 leading-relaxed text-navy/65">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* included + spec sheet */}
      <section className="container grid gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeading eyebrow="What's included" title={<>Everything handled, <span className="text-brand">start to finish.</span></>} />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {d.included.map((x, i) => (
              <Reveal key={x} delay={(i % 2) * 0.06}>
                <li className="flex h-full items-start gap-3 rounded-2xl border border-navy/10 p-4 transition-colors hover:border-brand/40 hover:bg-brand/[.03]">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  <span className="font-medium text-navy/80">{x}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-[2rem] bg-navy p-7 text-white shadow-[0_40px_80px_-30px_rgba(0,23,54,.55)] sm:p-9">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand/25 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_40%,rgba(255,255,255,.06)_50%,transparent_60%)]" />
            <div className="relative flex items-center justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand"><Icon className="h-6 w-6" /></span>
              <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">Spec sheet</span>
            </div>
            <p className="relative mt-6 font-display text-2xl font-bold">{s.name}</p>
            <dl className="relative mt-6 divide-y divide-white/10 border-y border-white/10">
              {d.specs.map((x) => (
                <div key={x.label} className="flex items-baseline justify-between gap-6 py-3.5">
                  <dt className="shrink-0 text-xs font-semibold uppercase tracking-wider text-white/45">{x.label}</dt>
                  <dd className="text-right text-[15px] font-semibold text-white/90">{x.value}</dd>
                </div>
              ))}
            </dl>
            <p className="relative mt-5 text-xs text-white/45">AGWA member #{site.agwa} · ABN {site.abn}</p>
          </div>
        </Reveal>
      </section>

      {/* gallery */}
      {d.gallery && d.gallery.length > 0 && (
        <section className="bg-navy-900 py-20 text-white sm:py-24">
          <div className="container">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading eyebrow="Recent work" title={<span className="text-white">{s.name} <span className="text-brand">projects.</span></span>} light />
              <Link href="/#projects" className="inline-flex items-center gap-2 font-semibold text-white/70 transition-all hover:gap-3 hover:text-brand">All projects <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className={`mt-10 grid grid-cols-2 gap-3 sm:gap-4 ${['', 'lg:grid-cols-2', 'lg:grid-cols-2', 'lg:grid-cols-3', 'lg:grid-cols-4'][Math.min(d.gallery.length, 4)]}`}>
              {d.gallery.slice(0, 4).map((src, i, arr) => (
                <Reveal key={src} delay={i * 0.06} className={arr.length === 3 && i === 0 ? 'col-span-2 lg:col-span-1' : ''}>
                  <div className={`group relative overflow-hidden rounded-3xl bg-white/5 ${arr.length <= 2 ? 'aspect-[4/5] sm:aspect-[4/3]' : arr.length === 3 && i === 0 ? 'aspect-[16/10] lg:aspect-[4/5]' : 'aspect-[4/5]'}`}>
                    <Image src={src} alt={`${s.name} project by Trident Glass Services`} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="shine" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* process */}
      <section className="container py-20 sm:py-24">
        <SectionHeading eyebrow="How it works" title={<>Four simple steps.</>} align="center" />
        <ol className="relative mt-12 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          <span className="absolute left-[12%] right-[12%] top-8 hidden h-px bg-gradient-to-r from-brand/0 via-brand/40 to-brand/0 lg:block" />
          {process.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <li className="relative flex flex-col items-center text-center">
                <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-white text-brand shadow-card ring-1 ring-navy/5">
                  <p.icon className="h-7 w-7" />
                  <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-navy text-[11px] font-bold text-white">{i + 1}</span>
                </span>
                <p className="mt-5 font-display text-base font-bold text-navy sm:text-lg">{p.title}</p>
                <p className="mt-1.5 max-w-[16rem] text-sm leading-relaxed text-navy/60">{p.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* faq + quote */}
      <section id="service-quote" className="scroll-mt-24 bg-sand py-20 sm:py-24">
        <div className="container grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="FAQs" title={<>{s.name} <span className="text-brand">questions.</span></>} />
            <div className="mt-10 grid gap-3">
              {d.faqs.map((f, i) => (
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
              <h2 className="mt-3 font-display text-2xl font-extrabold text-navy sm:text-3xl">Get a {s.name.toLowerCase()} quote</h2>
              <p className="mt-2 text-navy/60">Free measure and a fixed written quote. Or call <a href={site.phoneHref} className="font-semibold text-brand">{site.phone}</a>, 24/7.</p>
              <div className="mt-6">
                <RequestForm
                  id={`quote-${s.slug}`}
                  subject={`Quote request: ${s.name}`}
                  submitLabel="Send my request"
                  note="Opens your email app with the details filled in."
                  fields={[
                    { name: 'name', label: 'Name', required: true, autoComplete: 'name', placeholder: 'Your name' },
                    { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel', placeholder: '04xx xxx xxx' },
                    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'you@example.com' },
                    { name: 'suburb', label: 'Suburb', placeholder: 'e.g. Parramatta' },
                    { name: 'details', label: `About your ${s.name.toLowerCase()} job`, type: 'textarea', placeholder: 'Sizes, glass type, what happened…' },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* related */}
      <section className="container py-20 sm:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Related services" title={<>You might <span className="text-brand">also need.</span></>} />
          <Link href="/services" className="inline-flex items-center gap-2 font-semibold text-navy/70 transition-all hover:gap-3 hover:text-brand">All {services.length} services <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {related.map((r, i) => {
            const RIcon = iconFor(r.slug);
            return (
              <Reveal key={r.slug} delay={i * 0.06}>
                <Link href={serviceHref(r.slug)} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-navy shadow-card">
                  <Image src={r.image} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-navy/0" />
                  <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-xl bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-md transition-colors group-hover:bg-brand group-hover:ring-brand sm:left-5 sm:top-5"><RIcon className="h-5 w-5" /></span>
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                    <p className="font-display text-base font-bold leading-tight sm:text-xl">{r.name}</p>
                    <p className="mt-1 hidden text-sm text-white/70 sm:line-clamp-2">{r.short}</p>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">View <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <GoogleReviews above="#F6F4F0" below="#FFFFFF" />

      <CtaBand />
    </>
  );
}
