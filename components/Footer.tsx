import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUp, Award, Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { locationByName, locationHref, quickLinks, serviceHref, services, site, suburbs } from '@/lib/site';

const socials = [
  {
    label: 'Facebook',
    href: site.socials.facebook,
    icon: <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" fill="currentColor" />,
  },
  {
    label: 'Instagram',
    href: site.socials.instagram,
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </g>
    ),
  },
  {
    label: 'LinkedIn',
    href: site.socials.linkedin,
    icon: <path d="M6.9 21H3.3V9.3h3.6V21zM5.1 7.7a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM21 21h-3.6v-5.7c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V21H9.7V9.3h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5V21z" fill="currentColor" />,
  },
  {
    label: 'X',
    href: site.socials.x,
    icon: <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z" fill="currentColor" />,
  },
  {
    label: 'TikTok',
    href: site.socials.tiktok,
    icon: <path d="M16.6 3c.4 2.3 1.8 3.7 4.1 3.9v3.2c-1.5.1-2.8-.4-4.1-1.2v6.3c0 3.6-2.6 5.8-5.6 5.8-3.3 0-5.6-2.6-5.4-5.7.2-3 2.9-5.2 6.1-4.7v3.3c-1.5-.4-2.9.6-2.9 2 0 1.2 1 2.1 2.2 2.1 1.4 0 2.3-.9 2.3-2.6V3h3.3z" fill="currentColor" />,
  },
  {
    label: 'YouTube',
    href: site.socials.youtube,
    icon: <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.6 2.6 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" fill="currentColor" />,
  },
];

const contacts = [
  { icon: Phone, label: 'Call 24/7', value: site.phone, href: site.phoneHref, external: false },
  { icon: Mail, label: 'Email us', value: site.email, href: `mailto:${site.email}`, external: false },
  { icon: MapPin, label: 'Visit', value: 'Unit 7, 3 Tollis Place, Seven Hills NSW 2147', href: site.mapHref, external: true },
];

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white/45">
      <span className="h-px w-4 bg-brand" /> {children}
    </h3>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-900 pb-24 text-white sm:pb-0">
      <div className="pointer-events-none absolute -right-40 -top-20 h-[28rem] w-[28rem] rounded-full bg-brand/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-sky-500/5 blur-[120px]" />

      {/* contact strip */}
      <div className="container relative pt-14 sm:pt-16">
        <div className="grid gap-3 md:grid-cols-3">
          {contacts.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.external ? '_blank' : undefined}
              rel={c.external ? 'noopener noreferrer' : undefined}
              className="group flex min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/[.03] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-white/[.06]"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <c.icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-wider text-white/45">{c.label}</span>
                <span className="block text-sm font-semibold text-white [overflow-wrap:anywhere] sm:text-[15px] lg:truncate" title={c.value}>{c.value}</span>
              </span>
              <ArrowRight className="ml-auto hidden h-4 w-4 shrink-0 text-white/25 sm:block transition-all group-hover:translate-x-1 group-hover:text-brand" />
            </a>
          ))}
        </div>
      </div>

      {/* main */}
      <div className="container relative grid gap-12 py-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Link href="/" className="relative block h-12 w-[180px]" aria-label="Trident Glass Services home">
            <Image src="/logo-white.png" alt="Trident Glass Services" fill className="object-contain object-left" sizes="180px" />
          </Link>
          <p className="mt-5 max-w-sm leading-relaxed text-white/60">{site.tagline} Residential and commercial glazing across Sydney, with 24/7 emergency call-outs.</p>

          <div className="mt-6 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[.06] px-3 py-1.5 text-xs font-semibold text-white/75">
              <ShieldCheck className="h-3.5 w-3.5 text-brand" /> AGWA #{site.agwa}
            </span>
            <a href={site.nswSupplierUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-white/[.06] px-3 py-1.5 text-xs font-semibold text-white/75 transition-colors hover:bg-brand hover:text-white">
              <Award className="h-3.5 w-3.5 text-brand" /> NSW Gov. supplier ↗
            </a>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
              <Clock className="h-3.5 w-3.5" /> Open 24/7
            </span>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-white">
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>{s.icon}</svg>
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:col-span-8 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-2 lg:col-span-6">
            <Heading>Services</Heading>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px]">
              {services.slice(0, 12).map((s) => (
                <li key={s.slug}><Link href={serviceHref(s.slug)} className="link-slide text-white/70">{s.name}</Link></li>
              ))}
              <li className="col-span-2 pt-1">
                <Link href="/services" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all">All {services.length} services <ArrowRight className="h-4 w-4" /></Link>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <Heading>Company</Heading>
            <ul className="mt-5 grid gap-2.5 text-[15px]">
              {quickLinks.filter((l) => l.label !== 'Privacy Policy').map((l) => (
                <li key={l.label}><Link href={l.href} className="link-slide text-white/70">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <Heading>Service areas</Heading>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {suburbs.slice(0, 9).map((s) => (
                <Link key={s} href={locationByName(s) ? locationHref(locationByName(s)!.slug) : '/#areas'} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-white/65 transition-colors hover:border-brand hover:text-white">{s}</Link>
              ))}
            </div>
            <Link href="/service-areas" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-all hover:gap-2.5">
              All service areas <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="container flex flex-col gap-4 py-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved. <span className="whitespace-nowrap">ABN {site.abn}</span></p>
            <p>
              Designed &amp; Developed by{' '}
              <a href="https://digitalyazhi.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand transition-colors hover:text-white">
                Digital Yazhi
              </a>
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a href={`${site.url}/privacy-policy`} className="hover:text-white">Privacy Policy</a>
            <Link href="/#quote" className="hover:text-white">Contact</Link>
            <a href="#top" className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-white/70 transition-colors hover:border-brand hover:bg-brand hover:text-white" aria-label="Back to top">
              Top <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>

      {/* wordmark */}
      <div className="pointer-events-none relative -mb-[3vw] select-none overflow-hidden" aria-hidden>
        <p className="text-center font-display text-[19vw] font-black leading-[0.8] tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.07)]">TRIDENT</p>
      </div>
    </footer>
  );
}
