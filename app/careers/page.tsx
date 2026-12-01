import type { Metadata } from 'next';
import { Briefcase, Clock, MapPin, Sparkles, TrendingUp, Users, Wrench } from 'lucide-react';
import Reveal from '@/components/Reveal';
import RequestForm from '@/components/RequestForm';
import { PageHero, SectionHeading } from '@/components/ui';
import { jobs, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Work with Trident Glass Services. Send us your details for glazing and installation roles across Sydney.',
};

// NOTE: draft copy — adjust to reflect what you offer your team.
const perks = [
  { icon: Wrench, title: 'Varied work', text: 'Homes, offices, shops and strata — repairs one day, full installs the next.' },
  { icon: Users, title: 'Supportive team', text: 'Work alongside experienced glaziers who take pride in a tidy, safe job.' },
  { icon: TrendingUp, title: 'Room to grow', text: 'Build your skills across glass types, hardware and commercial fit-outs.' },
  { icon: MapPin, title: 'Sydney-based', text: 'Jobs across Sydney from our base in Seven Hills.' },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={<>Build your career <span className="text-brand">in glass.</span></>}
        intro="We're a Sydney glazing team that turns up fast and does the job right. If that sounds like you, we'd like to hear from you."
        image="/projects/partition-5.jpg"
      >
        <a href="#apply" className="btn-primary mt-8 !py-4">Send your details</a>
      </PageHero>

      <section className="container py-20 sm:py-24">
        <SectionHeading eyebrow="Why join us" title={<>Good work, <span className="text-brand">good people.</span></>} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="lift glow-border group h-full rounded-3xl border border-navy/10 bg-white p-6">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white"><p.icon className="h-6 w-6" /></span>
                <h3 className="mt-5 font-display text-lg font-bold text-navy">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-navy/65">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-navy py-20 text-white sm:py-24">
        <div className="container">
          <SectionHeading light eyebrow="Open roles" title="Current openings." />
          {jobs.length ? (
            <div className="mt-10 grid gap-4">
              {jobs.map((j) => (
                <div key={j.title} className="group flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/[.04] p-6 transition-colors hover:border-brand/50 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                  <div>
                    <h3 className="font-display text-2xl font-bold">{j.title}</h3>
                    <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/60">
                      <span className="flex items-center gap-1.5"><Briefcase className="h-4 w-4 text-brand" />{j.type}</span>
                      <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-brand" />{j.location}</span>
                    </p>
                    <p className="mt-3 max-w-2xl text-white/70">{j.summary}</p>
                  </div>
                  <a href="#apply" className="btn-primary shrink-0">Apply</a>
                </div>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="mt-10 flex flex-col items-start gap-6 rounded-3xl border border-dashed border-white/20 p-8 sm:flex-row sm:items-center">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand"><Sparkles className="h-6 w-6" /></span>
                <div className="flex-1">
                  <h3 className="font-display text-xl font-bold">No advertised roles right now</h3>
                  <p className="mt-1 text-white/65">We&apos;re always happy to hear from glaziers, apprentices and installers. Send your details and we&apos;ll be in touch when a spot opens up.</p>
                </div>
                <a href="#apply" className="btn-ghost shrink-0">Register interest</a>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section id="apply" className="scroll-mt-24 bg-sand py-20 sm:py-24">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Apply" title="Send us your details." intro="Tell us about your experience. You can attach your resume when your email app opens." />
            <p className="mt-6 flex items-center gap-2 text-sm text-navy/60"><Clock className="h-4 w-4 text-brand" /> Or email {site.email}</p>
          </div>
          <Reveal className="lg:col-span-8">
            <div className="rounded-[2rem] bg-white p-6 shadow-card sm:p-10">
              <RequestForm
                id="careers"
                subject="Job application"
                submitLabel="Send my application"
                note="Your email app will open — attach your resume before sending."
                fields={[
                  { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
                  { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel' },
                  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
                  { name: 'suburb', label: 'Suburb' },
                  { name: 'role', label: 'Role you are interested in', type: 'select', options: [...jobs.map((j) => j.title), 'Qualified glazier', 'Apprentice glazier', 'Installer / labourer', 'Office / admin', 'Other'] },
                  { name: 'experience', label: 'Years of experience', type: 'select', options: ['None yet', 'Under 1 year', '1–3 years', '3–5 years', '5+ years'] },
                  { name: 'about', label: 'About you', type: 'textarea', placeholder: 'Licences, tickets, past work, when you can start…' },
                ]}
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
