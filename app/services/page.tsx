import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { CtaBand, PageHero, ServiceCard } from '@/components/ui';
import Reveal from '@/components/Reveal';
import { iconFor } from '@/lib/serviceIcons';
import { serviceGroups, serviceHref, services, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Glass Services Sydney',
  description: `All ${services.length} glazing services from Trident Glass Services — repairs, replacement, shower screens, partitions, pool fencing, double glazing and more across Sydney.`,
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={<>{services.length} glass services, <span className="text-brand">one trusted team.</span></>}
        intro="Residential and commercial glazing across Sydney — from 24/7 emergency repairs to custom shower screens, office partitions and pool fencing."
        image="/projects/partition-8.jpg"
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {serviceGroups.map((g) => (
            <a key={g} href={`#${g.toLowerCase().replace(/[^a-z]+/g, '-')}`} className="rounded-full border border-navy/10 bg-white px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-brand hover:bg-brand hover:text-white">{g}</a>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="/#quote" className="btn-primary !py-4">Get a free quote <ArrowRight className="h-4 w-4" /></a>
          <a href={site.phoneHref} className="btn-outline !py-4"><Phone className="h-4 w-4 text-brand" /> {site.phone}</a>
        </div>
      </PageHero>

      {serviceGroups.map((g, gi) => {
        const list = services.filter((s) => s.group === g);
        return (
          <section key={g} id={g.toLowerCase().replace(/[^a-z]+/g, '-')} className={`scroll-mt-24 py-16 sm:py-20 ${gi % 2 ? 'bg-sand' : ''}`}>
            <div className="container">
              <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="eyebrow">{String(gi + 1).padStart(2, '0')} · {list.length} services</span>
                  <h2 className="h-section mt-3">{g}</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {list.map((s) => {
                    const Icon = iconFor(s.slug);
                    return (
                      <Link key={s.slug} href={serviceHref(s.slug)} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-navy shadow-sm ring-1 ring-navy/5 transition-colors hover:bg-navy hover:text-white">
                        <Icon className="h-3.5 w-3.5 text-brand" /> {s.name}
                      </Link>
                    );
                  })}
                </div>
              </Reveal>
              <div className={`mt-10 grid grid-cols-2 gap-3 sm:gap-4 ${list.length === 5 ? 'sm:grid-cols-3 lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
                {list.map((s, i) => <ServiceCard key={s.slug} s={s} index={i} />)}
              </div>
            </div>
          </section>
        );
      })}

      <CtaBand />
    </>
  );
}
