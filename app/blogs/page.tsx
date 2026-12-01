import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { CtaBand, PageHero } from '@/components/ui';
import { formatDate, posts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blogs',
  description: 'Glass care tips, repair advice and project ideas from the Trident Glass Services team in Sydney.',
};

export default function BlogsPage() {
  const [feature, ...rest] = posts;
  return (
    <>
      <PageHero eyebrow="Blogs" title={<>Glass tips & <span className="text-brand">advice.</span></>} intro="Practical guides on glass repairs, doors, windows and bathrooms from our Sydney glaziers." />

      <section className="container py-16 sm:py-20">
        {feature && (
          <Reveal>
            <Link href={`/blogs/${feature.slug}`} className="group grid overflow-hidden rounded-[2rem] border border-navy/10 bg-white shadow-card lg:grid-cols-2">
              <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[380px]">
                <Image src={feature.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute left-5 top-5 rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">Latest</span>
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{feature.category}</p>
                <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-navy transition-colors group-hover:text-brand sm:text-3xl">{feature.title}</h2>
                <p className="mt-4 text-navy/65">{feature.excerpt}</p>
                <p className="mt-6 flex items-center gap-3 text-sm text-navy/50">
                  {formatDate(feature.date)} <span className="h-1 w-1 rounded-full bg-navy/30" /> <Clock className="h-4 w-4" /> {feature.readMins} min read
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-navy">Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </div>
            </Link>
          </Reveal>
        )}

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <Link href={`/blogs/${p.slug}`} className="lift group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={p.image} alt="" fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{p.category}</p>
                  <h3 className="mt-2 font-display text-xl font-bold leading-snug text-navy transition-colors group-hover:text-brand">{p.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-navy/65">{p.excerpt}</p>
                  <p className="mt-auto flex items-center gap-2 pt-5 text-xs text-navy/50">
                    {formatDate(p.date)} <span className="h-1 w-1 rounded-full bg-navy/30" /> {p.readMins} min read
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
