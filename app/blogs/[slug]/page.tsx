import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check, Clock, Phone } from 'lucide-react';
import { CtaBand } from '@/components/ui';
import { formatDate, posts } from '@/lib/blog';
import { site } from '@/lib/site';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt, openGraph: { images: [p.image] } };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((x) => x.slug === slug);
  if (!post) notFound();
  const more = posts.filter((x) => x.slug !== slug).slice(0, 2);

  return (
    <>
      <article className="pt-[76px]">
        <header className="bg-gradient-to-br from-[#FFF8F2] via-white to-[#EEF3FA]">
          <div className="container max-w-3xl py-12 sm:py-16">
            <Link href="/blogs" className="inline-flex items-center gap-2 text-sm font-semibold text-navy/60 hover:text-brand">
              <ArrowLeft className="h-4 w-4" /> All articles
            </Link>
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-brand">{post.category}</p>
            <h1 className="mt-3 font-display text-3xl font-black leading-[1.08] tracking-tight text-navy [text-wrap:balance] sm:text-5xl">{post.title}</h1>
            <p className="mt-5 text-lg text-navy/65">{post.excerpt}</p>
            <p className="mt-6 flex items-center gap-3 text-sm text-navy/50">
              Trident Glass team <span className="h-1 w-1 rounded-full bg-navy/30" /> {formatDate(post.date)} <span className="h-1 w-1 rounded-full bg-navy/30" />
              <Clock className="h-4 w-4" /> {post.readMins} min read
            </p>
          </div>
        </header>
        <div className="container max-w-4xl">
          <div className="relative -mb-4 aspect-[16/9] overflow-hidden rounded-[2rem] shadow-card">
            <Image src={post.image} alt="" fill priority sizes="(min-width:1024px) 900px, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="container max-w-3xl py-14">
          <div className="space-y-5 text-[17px] leading-[1.75] text-navy/80">
            {post.body.map((b, i) =>
              b.h ? (
                <h2 key={i} className="pt-4 font-display text-2xl font-bold text-navy">{b.h}</h2>
              ) : b.list ? (
                <ul key={i} className="space-y-2.5">
                  {b.list.map((li) => (
                    <li key={li} className="flex gap-3">
                      <span className="mt-1.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white"><Check className="h-3 w-3" /></span>
                      {li}
                    </li>
                  ))}
                </ul>
              ) : (
                <p key={i}>{b.p}</p>
              ),
            )}
          </div>

          <div className="mt-12 flex flex-col items-start gap-5 rounded-3xl bg-navy p-7 text-white sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-xl font-bold">Need a glazier?</p>
              <p className="mt-1 text-white/65">Free quotes, and emergency call-outs 24/7 across Sydney.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <a href={site.phoneHref} className="btn-ghost !px-5 !py-3"><Phone className="h-4 w-4 text-brand" /> {site.phone}</a>
              <Link href="/#quote" className="btn-primary !px-5 !py-3">Get a quote</Link>
            </div>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="bg-sand py-16">
          <div className="container max-w-5xl">
            <h2 className="font-display text-2xl font-extrabold text-navy">More articles</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {more.map((p) => (
                <Link key={p.slug} href={`/blogs/${p.slug}`} className="lift group flex gap-4 rounded-3xl bg-white p-4">
                  <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-2xl">
                    <Image src={p.image} alt="" fill sizes="112px" className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand">{p.category}</p>
                    <p className="mt-1 font-display font-bold leading-snug text-navy group-hover:text-brand">{p.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
