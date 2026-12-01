'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ChevronDown, Menu, Phone, Snowflake, X, Zap } from 'lucide-react';
import { holiday, nav, services, site } from '@/lib/site';

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overHero = !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <>
      {/* Top bar */}
      <div className={`relative z-50 text-white ${holiday.enabled ? 'bg-gradient-to-r from-brand-600 via-brand to-brand-600' : 'bg-navy-900'}`}>
        <div className="container flex h-9 items-center justify-between gap-4 text-[13px] font-medium">
          <p className="flex min-w-0 items-center gap-2">
            {holiday.enabled ? <Snowflake className="h-3.5 w-3.5 shrink-0 animate-[spin_6s_linear_infinite]" aria-hidden /> : <Zap className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden />}
            <span className="truncate">
              {holiday.enabled ? holiday.message : '24/7 emergency glass repairs'}
              <span className="hidden opacity-80 lg:inline"> {holiday.enabled ? holiday.note : '· Same-day response across Sydney'}</span>
            </span>
          </p>
          <a href={site.phoneHref} className="hidden shrink-0 items-center gap-1.5 font-semibold hover:opacity-80 sm:inline-flex">
            <Phone className="h-3.5 w-3.5" aria-hidden /> {site.phone} · 24/7
          </a>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          overHero
            ? 'bg-transparent'
            : 'border-b border-navy/5 bg-white/85 shadow-[0_4px_30px_-12px_rgba(0,23,54,.25)] backdrop-blur-xl'
        } -mb-[76px]`}
      >
        <div className="container flex h-[76px] items-center justify-between gap-6">
          <Link href="/" className="relative block h-10 w-[148px] shrink-0" aria-label="Trident Glass Services home">
            <Image src="/logo.png" alt="Trident Glass Services" fill priority className="object-contain object-left" sizes="148px" />
          </Link>

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
            {nav.map((item) => {
              const active = !item.href.includes('#') && (pathname === item.href || pathname.startsWith(item.href + '/'));
              const cls = `nav-link inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors ${active ? 'bg-navy/5 text-navy' : 'text-navy/75 hover:bg-navy/5 hover:text-navy'}`;
              if (!item.dropdown) return <Link key={item.href} href={item.href} className={cls}>{item.label}</Link>;
              return (
                <div key={item.href} className="group/dd relative">
                  <Link href={item.href} className={cls} aria-haspopup="true">
                    {item.label} <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover/dd:rotate-180" />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover/dd:visible group-hover/dd:opacity-100 group-focus-within/dd:visible group-focus-within/dd:opacity-100">
                    <div className="grid grid-cols-2 gap-1 rounded-3xl border border-navy/10 bg-white p-3 shadow-[0_30px_60px_-20px_rgba(0,23,54,.35)]">
                      {services.map((sv) => (
                        <Link key={sv.slug} href="/#services" className="rounded-xl px-3 py-2 text-sm font-medium text-navy/75 transition-colors hover:bg-sand hover:text-brand">
                          {sv.name}
                        </Link>
                      ))}
                      <Link href="/#quote" className="col-span-2 mt-1 rounded-xl bg-navy px-3 py-2.5 text-center text-sm font-semibold text-white hover:bg-brand">
                        Not sure? Get a free quote →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              className={`hidden items-center gap-2 rounded-full px-4 py-2.5 text-[15px] font-semibold md:inline-flex xl:hidden 2xl:inline-flex ${
                'text-navy hover:bg-navy/5'
              }`}
            >
              <Phone className="h-4 w-4 text-brand" aria-hidden /> {site.phone}
            </a>
            <a href="/#quote" className="btn-primary hidden whitespace-nowrap !px-5 !py-2.5 sm:inline-flex">
              Get a free quote
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className={`grid h-11 w-11 place-items-center rounded-full xl:hidden ${'text-navy hover:bg-navy/5'}`}
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-[60] overflow-hidden xl:hidden ${open ? '' : 'pointer-events-none invisible'}`} aria-hidden={!open}>
        <div className={`absolute inset-0 bg-navy-900/60 backdrop-blur-sm transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`} onClick={() => setOpen(false)} />
        <div
          className={`absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col bg-white p-6 shadow-2xl transition-transform duration-300 ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
          role="dialog"
          aria-label="Menu"
        >
          <div className="flex items-center justify-between">
            <div className="relative h-9 w-[132px]">
              <Image src="/logo.png" alt="Trident Glass Services" fill className="object-contain object-left" sizes="132px" />
            </div>
            <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full text-navy hover:bg-navy/5" aria-label="Close menu">
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="mt-6 flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain" aria-label="Mobile">
            {nav.map((item) =>
              item.dropdown ? (
                <details key={item.href} className="group border-b border-navy/5 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between py-3.5 font-display text-xl font-bold text-navy">
                    {item.label} <ChevronDown className="h-5 w-5 text-brand transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="grid grid-cols-2 gap-1 pb-3">
                    {services.map((sv) => (
                      <Link key={sv.slug} href="/#services" onClick={() => setOpen(false)} className="rounded-lg px-2 py-1.5 text-sm text-navy/70 hover:bg-sand hover:text-brand">
                        {sv.name}
                      </Link>
                    ))}
                  </div>
                </details>
              ) : (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-navy/5 py-3.5 font-display text-xl font-bold text-navy">
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <div className="mt-auto space-y-3 pt-4">
            <a href={site.phoneHref} className="btn-dark w-full">
              <Phone className="h-4 w-4" /> Call {site.phone}
            </a>
            <a href="/#quote" onClick={() => setOpen(false)} className="btn-primary w-full">
              Get a free quote
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
