'use client';
import { useState } from 'react';
import { Search } from 'lucide-react';
import { INTEGRATIONS, INTEGRATION_CATS } from '@/lib/content';
export function IntegrationsGrid() {
  const [cat, setCat] = useState('All'); const [q, setQ] = useState('');
  const list = INTEGRATIONS.filter(i => (cat === 'All' || i[1] === cat) && i[0].toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <div className="relative mb-6 max-w-md"><Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search integrations" className="input !pl-11" aria-label="Search integrations" /></div>
      <div className="mb-8 flex flex-wrap gap-2">{INTEGRATION_CATS.map(c => <button key={c} onClick={() => setCat(c)} className={`chip !text-[13px] ${cat === c ? 'chip-on' : ''}`}>{c}</button>)}</div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map(([n, c, d]) => <div key={n} className="card flex items-center gap-4 p-5 transition hover:border-pink/50"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink text-[13px] font-bold text-white">{n.slice(0, 2).toUpperCase()}</span><div><h3 className="text-[15px] font-medium">{n}</h3><p className="text-[12px] text-ink/55">{d}</p></div></div>)}{!list.length && <p className="text-ink/50">No integrations match. <a className="text-pink" href="/company/contact">Ask us about yours.</a></p>}</div>
    </div>
  );
}
