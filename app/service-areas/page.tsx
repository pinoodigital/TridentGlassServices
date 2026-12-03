import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { CtaBand, PageHero } from '@/components/ui';
import { locationHref, locations, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Service Areas | Glaziers Across Sydney',
  description: 'Trident Glass Services covers suburbs across Sydney — Western Sydney, the Hills District, Northern Sydney, the Inner West and more — plus Perth. Find your suburb.',
  alternates: { canonical: '/service-areas' },
};

export default function ServiceAreasPage() {
  const regions = Array.from(new Set(locations.map((l) => l.region)));
  return (
    <>
      <PageHero
        eyebrow="Service areas"
        title={<>Glaziers across <span className="text-brand">greater Sydney.</span></>}
        intro="From our Seven Hills workshop we cover Western Sydney, the Hills District, Northern Sydney, the Inner West and beyond — plus our Perth coverage zone. Find your suburb below."
        image="/projects/window-7.jpg"
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={site.phoneHref} className="btn-primary !py-4"><Phone className="h-4 w-4" /> {site.phone}</a>
          <Link href="/#areas" className="btn-outline !py-4">View on the map <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </PageHero>

      <section className="container py-20 sm:py-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {regions.map((r, i) => {
            const list = locations.filter((l) => l.region === r);
            return (
              <Reveal key={r} delay={(i % 3) * 0.06}>
                <div className="h-full rounded-3xl border border-navy/10 bg-white p-6 transition-shadow hover:shadow-card sm:p-7">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="font-display text-xl font-extrabold text-navy">{r}</h2>
                    <span className="text-xs font-bold uppercase tracking-widest text-brand">{list.length} {list.length === 1 ? 'area' : 'areas'}</span>
                  </div>
                  <ul className="mt-5 grid gap-1.5">
                    {list.map((l) => (
                      <li key={l.slug}>
                        <Link href={locationHref(l.slug)} className="group flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[15px] font-semibold text-navy/80 transition-colors hover:bg-sand hover:text-navy">
                          <MapPin className="h-4 w-4 text-brand" />
                          <span className="flex-1">{l.name}</span>
                          <ArrowRight className="h-4 w-4 text-navy/20 transition-all group-hover:translate-x-0.5 group-hover:text-brand" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-10 text-center text-navy/60">Not listed? We travel across greater Sydney — call <a href={site.phoneHref} className="font-semibold text-brand">{site.phone}</a> to check.</p>
      </section>

      <CtaBand />
    </>
  );
}
