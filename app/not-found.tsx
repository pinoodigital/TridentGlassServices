import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-display text-8xl font-black text-brand">404</p>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-navy">This page has shattered.</h1>
      <p className="mt-3 text-navy/60">The page you&apos;re after doesn&apos;t exist — but we can still fix your glass.</p>
      <Link href="/" className="btn-primary mt-8">Back to home</Link>
    </section>
  );
}
