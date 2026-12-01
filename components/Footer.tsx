import Image from 'next/image';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { quickLinks, services, site } from '@/lib/site';

function Social({ href, label, d }: { href: string; label: string; d: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-brand hover:bg-brand hover:text-white">
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
        <path d={d} />
      </svg>
    </a>
  );
}

const icons = {
  facebook: 'M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z',
  instagram: 'M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM21 8.1c-.1-1.5-.4-2.8-1.5-3.9S17 2.8 15.5 2.7C14 2.6 10 2.6 8.5 2.7 7 2.8 5.7 3.1 4.6 4.2S3.1 6.6 3 8.1c-.1 1.5-.1 6.3 0 7.8.1 1.5.4 2.8 1.5 3.9s2.4 1.4 3.9 1.5c1.5.1 5.5.1 7 0 1.5-.1 2.8-.4 3.9-1.5s1.4-2.4 1.5-3.9c.1-1.5.1-6.3 0-7.8z',
  linkedin: 'M6.9 21H3.3V9.3h3.6V21zM5.1 7.7a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM21 21h-3.6v-5.7c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V21H9.7V9.3h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5V21z',
  x: 'M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z',
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-900 pb-24 text-white sm:pb-0">
      <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />
      <div className="container relative grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <div className="relative h-12 w-[180px]">
            <Image src="/logo-white.png" alt="Trident Glass Services" fill className="object-contain object-left" sizes="180px" />
          </div>
          <p className="mt-6 max-w-sm text-white/60">{site.tagline} Residential and commercial glazing across Sydney, with 24/7 emergency call-outs.</p>
          <div className="mt-6 flex gap-2">
            <Social href={site.socials.facebook} label="Facebook" d={icons.facebook} />
            <Social href={site.socials.instagram} label="Instagram" d={icons.instagram} />
            <Social href={site.socials.linkedin} label="LinkedIn" d={icons.linkedin} />
            <Social href={site.socials.x} label="X" d={icons.x} />
          </div>
          <div className="mt-8 flex flex-wrap gap-2 text-xs text-white/60">
            <span className="rounded-full border border-white/15 px-3 py-1.5">AGWA Member #{site.agwa}</span>
            <a href={site.nswSupplierUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 px-3 py-1.5 transition-colors hover:border-brand hover:text-white">NSW Government Supplier ↗</a>
            <span className="rounded-full border border-white/15 px-3 py-1.5">ABN {site.abn}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40">Services</h3>
            <ul className="mt-5 grid gap-2.5 text-[15px]">
              {services.slice(0, 9).map((s) => (
                <li key={s.slug}>
                  <a href="/#services" className="link-slide text-white/75">{s.name}</a>
                </li>
              ))}
              <li><a href="/#services" className="font-semibold text-brand">All services →</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40">Quick links</h3>
            <ul className="mt-5 grid gap-2.5 text-[15px]">
              {quickLinks.map((l) => (
                <li key={l.label}><a href={l.href} className="link-slide text-white/75">{l.label}</a></li>
              ))}
              <li><a href="/#areas" className="link-slide text-white/75">Service areas</a></li>
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40">Contact</h3>
            <ul className="mt-5 grid gap-4 text-[15px]">
              <li><a href={site.phoneHref} className="flex gap-3 text-white hover:text-brand"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{site.phone}<span className="text-white/45">24/7</span></a></li>
              <li><a href={`mailto:${site.email}`} className="flex gap-3 break-all text-white/75 hover:text-brand"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{site.email}</a></li>
              <li><a href={site.mapHref} target="_blank" rel="noreferrer" className="flex gap-3 text-white/75 hover:text-brand"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{site.address}</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-3 py-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/#quote" className="hover:text-white">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
