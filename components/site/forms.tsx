'use client';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { CheckDot } from './ui';

async function save(row: Record<string, string>) {
  const { error } = await supabaseBrowser().from('bb_demo_requests').insert(row);
  return error?.message;
}
export function ContactForm() {
  const [f, setF] = useState({ name: '', email: '', company: '', message: '' }); const [st, setSt] = useState<'idle' | 'busy' | 'done'>('idle'); const [err, setErr] = useState('');
  async function go(e: React.FormEvent) { e.preventDefault(); setSt('busy'); const m = await save({ ...f, kind: 'contact' }); if (m) { setErr(m); setSt('idle'); } else setSt('done'); }
  if (st === 'done') return <div className="py-12 text-center"><CheckDot className="!h-12 !w-12" /><p className="mt-4 text-[20px] font-medium">Message sent. Thank you!</p></div>;
  return <form onSubmit={go} className="space-y-4">{(['name', 'email', 'company'] as const).map(k => <div key={k}><label className="label capitalize">{k}</label><input required={k !== 'company'} type={k === 'email' ? 'email' : 'text'} className="input" value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} /></div>)}<div><label className="label">How can we help?</label><textarea required rows={4} className="input" value={f.message} onChange={e => setF({ ...f, message: e.target.value })} /></div>{err && <p className="text-[13px] text-red-600">{err}</p>}<button disabled={st === 'busy'} className="btn-pink w-full disabled:opacity-60">{st === 'busy' ? 'Sending…' : 'Send message'}</button></form>;
}
