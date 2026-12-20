'use client';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { CheckDot } from './ui';

async function save(row: Record<string, string>) {
  const { error } = await supabaseBrowser().from('bb_demo_requests').insert(row);
  return error?.message;
}
export function DemoWizard() {
  const [step, setStep] = useState(1); const [f, setF] = useState({ name: '', email: '', company: '', company_size: '', interest: '', message: '' });
  const [st, setSt] = useState<'idle' | 'busy' | 'done'>('idle'); const [err, setErr] = useState('');
  const set = (k: string) => (e: React.ChangeEvent<any>) => setF({ ...f, [k]: e.target.value });
  async function next(e: React.FormEvent) {
    e.preventDefault(); if (step < 3) return setStep(step + 1);
    setSt('busy'); const m = await save({ ...f, kind: 'demo' }); if (m) { setErr(m); setSt('idle'); } else setSt('done');
  }
  if (st === 'done') return <div className="py-14 text-center"><CheckDot className="!h-12 !w-12" /><h3 className="mt-5 text-[24px] font-medium">You’re booked in for a follow-up.</h3><p className="mt-2 text-ink/60">We’ll email {f.email} within one business day to schedule your 30-minute demo.</p></div>;
  return (
    <form onSubmit={next}>
      <div className="mb-6 text-[13px] text-ink/50">Step {step} of 3</div><div className="mb-8 flex gap-2">{[1, 2, 3].map(n => <div key={n} className={`h-1 flex-1 rounded ${n <= step ? 'bg-pink' : 'bg-line'}`} />)}</div>
      {step === 1 && <div className="space-y-4"><div><label className="label">Full name</label><input required className="input" value={f.name} onChange={set('name')} /></div><div><label className="label">Work email</label><input required type="email" className="input" value={f.email} onChange={set('email')} /></div></div>}
      {step === 2 && <div className="space-y-4"><div><label className="label">Company</label><input required className="input" value={f.company} onChange={set('company')} /></div><div><label className="label">Company size</label><select required className="input" value={f.company_size} onChange={set('company_size')}><option value="">Select…</option>{['1-10', '11-50', '51-200', '201-500', '500+'].map(s => <option key={s}>{s}</option>)}</select></div></div>}
      {step === 3 && <div className="space-y-4"><div><label className="label">What do you want to improve first?</label><select required className="input" value={f.interest} onChange={set('interest')}><option value="">Select…</option>{['Budgeting & forecasting', 'Consolidation', 'Month-end close', 'Cash forecasting', 'Reporting', 'AI for finance'].map(s => <option key={s}>{s}</option>)}</select></div><div><label className="label">Anything else? (optional)</label><textarea rows={3} className="input" value={f.message} onChange={set('message')} /></div></div>}
      {err && <p className="mt-4 text-[13px] text-red-600">Couldn’t submit: {err}</p>}
      <div className="mt-8 flex gap-3">{step > 1 && <button type="button" onClick={() => setStep(step - 1)} className="btn-ghost">Back</button>}<button disabled={st === 'busy'} className="btn-pink flex-1 disabled:opacity-60">{step < 3 ? 'Next' : st === 'busy' ? 'Sending…' : 'Request demo'}<ArrowRight size={15} /></button></div>
    </form>
  );
}
export function ContactForm() {
  const [f, setF] = useState({ name: '', email: '', company: '', message: '' }); const [st, setSt] = useState<'idle' | 'busy' | 'done'>('idle'); const [err, setErr] = useState('');
  async function go(e: React.FormEvent) { e.preventDefault(); setSt('busy'); const m = await save({ ...f, kind: 'contact' }); if (m) { setErr(m); setSt('idle'); } else setSt('done'); }
  if (st === 'done') return <div className="py-12 text-center"><CheckDot className="!h-12 !w-12" /><p className="mt-4 text-[20px] font-medium">Message sent. Thank you!</p></div>;
  return <form onSubmit={go} className="space-y-4">{(['name', 'email', 'company'] as const).map(k => <div key={k}><label className="label capitalize">{k}</label><input required={k !== 'company'} type={k === 'email' ? 'email' : 'text'} className="input" value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} /></div>)}<div><label className="label">How can we help?</label><textarea required rows={4} className="input" value={f.message} onChange={e => setF({ ...f, message: e.target.value })} /></div>{err && <p className="text-[13px] text-red-600">{err}</p>}<button disabled={st === 'busy'} className="btn-pink w-full disabled:opacity-60">{st === 'busy' ? 'Sending…' : 'Send message'}</button></form>;
}
