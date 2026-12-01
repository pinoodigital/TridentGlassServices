import type { Metadata } from 'next';
import { Building2, CalendarCheck, ClipboardList, Hammer, Home, Layers, Ruler, Phone } from 'lucide-react';
import Reveal from '@/components/Reveal';
import RequestForm from '@/components/RequestForm';
import { CtaBand, PageHero, SectionHeading } from '@/components/ui';
import { services, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Book a Consultation',
  description: 'Book a glazing consultation with Trident Glass Services. We assess the job, measure up and recommend the right glass for homes and businesses across Sydney.',
};

// NOTE: draft copy — check it matches how you run consultations.
const covers = [
  { icon: Ruler, title: 'Measure & assess', text: 'We look at the space, the frame and any existing glass, and take accurate measurements.' },
  { icon: Layers, title: 'Glass options', text: 'Clear, frosted, toughened, laminated or double glazed — we explain what suits the job.' },
  { icon: ClipboardList, title: 'Clear quote', text: 'You get an itemised quote with the glass, hardware and installation spelled out.' },
  { icon: CalendarCheck, title: 'Scheduling', text: 'We agree a time that works for you, with minimal disruption to your home or business.' },
];

const who = [
  { icon: Home, title: 'Homeowners', text: 'Shower screens, splashbacks, windows, sliding doors, pool fencing and balustrades.' },
  { icon: Hammer, title: 'Builders & renovators', text: 'Glazing packages for renovations and new builds, measured and installed to schedule.' },
  { icon: Building2, title: 'Businesses & property managers', text: 'Office partitions, shopfronts, lift mirrors and ongoing maintenance across your sites.' },
];

const steps = ['Send your request', 'We confirm a time', 'On-site visit', 'Your quote'];

export default function ConsultationPage() {
  return (
    <>
      <PageHero
        eyebrow="Consultation"
        title={<>Talk to a glazier <span className="text-brand">before you decide.</span></>}
        intro="Planning a renovation, fit-out or replacement? Book a consultation and our team will assess the job, measure up and recommend the right glass."
        image="/projects/partition-7.jpg"
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#book" className="btn-primary !py-4">Book a consultation</a>
          <a href={site.phoneHref} className="btn-outline !py-4"><Phone className="h-4 w-4 text-brand" /> {site.phone}</a>
        </div>
        <ol className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-navy/70">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-3">
              <span className="flex items-center gap-2"><span className="grid h-6 w-6 place-items-center rounded-full bg-navy text-[11px] text-white">{i + 1}</span>{s}</span>
              {i < steps.length - 1 && <span className="h-px w-6 bg-navy/20" />}
            </li>
          ))}
        </ol>
      </PageHero>

      <section className="container py-20 sm:py-24">
        <SectionHeading eyebrow="What we cover" title={<>Everything you need to <span className="text-brand">plan with confidence.</span></>} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {covers.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <div className="lift glow-border group h-full rounded-3xl border border-navy/10 bg-white p-6">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white"><c.icon className="h-6 w-6" /></span>
                <h3 className="mt-5 font-display text-lg font-bold text-navy">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-navy/65">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-navy py-20 text-white sm:py-24">
        <div className="container">
          <SectionHeading light eyebrow="Who it's for" title="Homes, builds and businesses." />
          <div className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-3">
            {who.map((w) => (
              <div key={w.title} className="group bg-navy p-7 transition-colors hover:bg-navy-700">
                <w.icon className="h-7 w-7 text-brand transition-transform group-hover:-translate-y-0.5" />
                <h3 className="mt-5 font-display text-xl font-bold">{w.title}</h3>
                <p className="mt-2 text-white/65">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="book" className="scroll-mt-24 bg-sand py-20 sm:py-24">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Book now" title="Request a consultation." intro="Tell us a little about the job and when suits you. We'll confirm a time." />
            <div className="mt-8 rounded-3xl bg-white p-6 shadow-card">
              <p className="text-sm font-semibold text-navy/50">Prefer to talk?</p>
              <a href={site.phoneHref} className="mt-1 block font-display text-2xl font-extrabold text-navy hover:text-brand">{site.phone}</a>
              <p className="mt-1 text-sm text-navy/55">Available 24/7 for urgent jobs</p>
            </div>
          </div>
          <Reveal className="lg:col-span-8">
            <div className="rounded-[2rem] bg-white p-6 shadow-card sm:p-10">
              <RequestForm
                id="consult"
                subject="Consultation request"
                submitLabel="Request my consultation"
                note="We usually reply within one business day."
                fields={[
                  { name: 'name', label: 'Name', required: true, autoComplete: 'name', placeholder: 'Your name' },
                  { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel', placeholder: '04xx xxx xxx' },
                  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'you@example.com' },
                  { name: 'suburb', label: 'Suburb', placeholder: 'e.g. Castle Hill' },
                  { name: 'property', label: 'Property type', type: 'select', options: ['Home', 'Business / office', 'Shop / retail', 'Building / strata', 'New build or renovation'] },
                  { name: 'service', label: 'Service', type: 'select', options: [...services.map((s) => s.name), 'Not sure yet'] },
                  { name: 'date', label: 'Preferred date', type: 'date' },
                  { name: 'time', label: 'Preferred time', type: 'select', options: ['Morning', 'Midday', 'Afternoon', 'Any time'] },
                  { name: 'details', label: 'About the project', type: 'textarea', placeholder: 'What are you planning? Sizes, style, timing…' },
                ]}
              />
            </div>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
