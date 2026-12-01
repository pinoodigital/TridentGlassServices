'use client';

import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { site } from '@/lib/site';

type Field =
  | { name: string; label: string; type?: 'text' | 'email' | 'tel' | 'date'; required?: boolean; placeholder?: string; full?: boolean; autoComplete?: string }
  | { name: string; label: string; type: 'select'; options: string[]; full?: boolean }
  | { name: string; label: string; type: 'textarea'; placeholder?: string };

// Opens the visitor's email app with the details filled in.
// Connect to a form service or an API route to receive submissions directly.
export default function RequestForm({ id, subject, fields, submitLabel, note }: { id: string; subject: string; fields: Field[]; submitLabel: string; note?: string }) {
  const [sent, setSent] = useState(false);
  const input = 'w-full rounded-2xl border border-navy/10 bg-white px-4 py-3.5 text-[15px] text-navy outline-none transition placeholder:text-navy/35 focus:border-brand focus:ring-4 focus:ring-brand/15';
  const label = 'mb-2 block text-sm font-semibold text-navy/80';

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = fields.map((x) => `${x.label}: ${f.get(x.name) ?? ''}`).join('\n');
    const first = f.get(fields[0].name);
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${subject}${first ? ' – ' + first : ''}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-3xl bg-sand p-10 text-center text-navy">
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand" />
        <h3 className="mt-4 font-display text-2xl font-bold">Almost done</h3>
        <p className="mt-2 text-navy/65">
          Your email app should have opened with your details — just press send. You can also call <a href={site.phoneHref} className="font-semibold text-brand">{site.phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      {fields.map((x) => {
        const fid = `${id}-${x.name}`;
        if (x.type === 'textarea')
          return (
            <div key={x.name} className="sm:col-span-2">
              <label htmlFor={fid} className={label}>{x.label}</label>
              <textarea id={fid} name={x.name} rows={4} placeholder={x.placeholder} className={input} />
            </div>
          );
        if (x.type === 'select')
          return (
            <div key={x.name} className={x.full ? 'sm:col-span-2' : ''}>
              <label htmlFor={fid} className={label}>{x.label}</label>
              <select id={fid} name={x.name} className={input} defaultValue={x.options[0]}>
                {x.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
          );
        return (
          <div key={x.name} className={x.full ? 'sm:col-span-2' : ''}>
            <label htmlFor={fid} className={label}>{x.label}</label>
            <input id={fid} name={x.name} type={x.type ?? 'text'} required={x.required} placeholder={x.placeholder} autoComplete={x.autoComplete} className={input} />
          </div>
        );
      })}
      <button type="submit" className="btn-primary !py-4 text-base sm:col-span-2">
        <Send className="h-4 w-4" /> {submitLabel}
      </button>
      {note && <p className="text-center text-xs text-navy/45 sm:col-span-2">{note}</p>}
    </form>
  );
}
