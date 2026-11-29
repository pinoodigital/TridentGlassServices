'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, Phone, Snowflake, X, Zap } from 'lucide-react';
import { holiday, nav, site } from '@/lib/site';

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
      {holiday.enabled && (
        <div className="relative z-50 overflow-hidden bg-gradient-to-r from-brand-600 via-brand to-brand-600 text-white">
          <div className="container flex h-9 items-center justify-center gap-2 text-center text-[13px] font-medium">
            <Snowflake className="h-3.5 w-3.5 shrink-0 animate-[spin_6s_linear_infinite]" aria-hidden />
            <span className="truncate">
              {holiday.message}
              <span className="hidden text-white/80 md:inline"> {holiday.note}</span>
            </span>
          </div>
        </div>
      )}
      {/* Emergency strip */}
      <div className="relative z-50 bg-navy-900 text-white">
        <div className="container flex h-10 items-center justify-between gap-4 text-[13px]">
          <p className="flex items-center gap-2 truncate">
            <Zap className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden />
            <span className="truncate">
              <span className="font-semibold">24/7 emergency glass repairs</span>
              <span className="hidden text-white/60 sm:inline"> · Same-day response across Sydney</span>
            </span>
          </p>
          <a href={site.phoneHref} className="hidden shrink-0 font-semibold text-white hover:text-brand sm:block">
            {site.phone}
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
            <Image src={overHero ? '/logo-white.png' : '/logo.png'} alt="Trident Glass Services" fill priority className="object-contain object-left" sizes="148px" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {nav.map((item) => {
              const active = false;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`nav-link rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                    overHero ? 'text-white/85 hover:bg-white/10 hover:text-white' : 'text-navy/75 hover:bg-navy/5 hover:text-navy'
                  } ${active ? (overHero ? 'bg-white/15 text-white' : 'bg-navy/5 text-navy') : ''}`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              className={`hidden items-center gap-2 rounded-full px-4 py-2.5 text-[15px] font-semibold md:inline-flex ${
                overHero ? 'text-white hover:bg-white/10' : 'text-navy hover:bg-navy/5'
              }`}
            >
              <Phone className="h-4 w-4 text-brand" aria-hidden /> {site.phone}
            </a>
            <a href="#quote" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
              Get a free quote
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${overHero ? 'text-white hover:bg-white/10' : 'text-navy hover:bg-navy/5'}`}
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-[60] overflow-hidden lg:hidden ${open ? '' : 'pointer-events-none invisible'}`} aria-hidden={!open}>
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
          <nav className="mt-8 flex flex-col" aria-label="Mobile">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-navy/5 py-4 font-display text-2xl font-bold text-navy">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto space-y-3">
            <a href={site.phoneHref} className="btn-dark w-full">
              <Phone className="h-4 w-4" /> Call {site.phone}
            </a>
            <a href="#quote" onClick={() => setOpen(false)} className="btn-primary w-full">
              Get a free quote
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
