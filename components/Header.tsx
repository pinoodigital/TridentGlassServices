'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ChevronDown, Menu, Phone, Snowflake, X, Zap } from 'lucide-react';
import { holiday, nav, services, site } from '@/lib/site';
import ServicesMegaMenu from './ServicesMegaMenu';
import MobileMenu from './MobileMenu';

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
                  <div className="invisible absolute left-1/2 top-full z-50 -translate-x-[38%] translate-y-2 pt-3 opacity-0 transition-all duration-300 ease-out group-hover/dd:visible group-hover/dd:translate-y-0 group-hover/dd:opacity-100 group-focus-within/dd:visible group-focus-within/dd:translate-y-0 group-focus-within/dd:opacity-100">
                    <ServicesMegaMenu />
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

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
