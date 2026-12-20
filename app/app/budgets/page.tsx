'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { Title, Panel, Spinner, Empty, Notice, useBudgets, useProfile } from '@/components/app/kit';

export default function Budgets() {
  const { budgets, loading, reload, error } = useBudgets(); const { limits } = useProfile();
  const [name, setName] = useState(''); const [fy, setFy] = useState(new Date().getFullYear()); const [cur, setCur] = useState('USD'); const [msg, setMsg] = useState<{ k: 'error' | 'ok'; t: string } | null>(null); const [busy, setBusy] = useState(false);
  async function add(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg(null);
    const sb = supabaseBrowser(); const { data: { user } } = await sb.auth.getUser();
    const { error } = await sb.from('bb_budgets').insert({ user_id: user!.id, name, fiscal_year: fy, currency: cur, status: 'active' });
    if (error) setMsg({ k: 'error', t: error.message }); else { setMsg({ k: 'ok', t: 'Budget created.' }); setName(''); await reload(); } setBusy(false);
  }
  async function del(id: string) { if (!confirm('Delete this budget and all its lines and actuals?')) return; const { error } = await supabaseBrowser().from('bb_budgets').delete().eq('id', id); if (error) setMsg({ k: 'error', t: error.message }); else reload(); }
  return (<>
    <Title t="Budgets" sub={`Your plan allows ${limits.budgets >= 9999 ? 'unlimited' : limits.budgets} active budget(s).`} />
    <Panel className="mb-6"><form onSubmit={add} className="grid gap-4 sm:grid-cols-[2fr_1fr_1fr_auto] sm:items-end"><div><label className="label" htmlFor="bn">Budget name</label><input id="bn" required className="input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. FY26 Operating Budget" /></div><div><label className="label" htmlFor="fy">Fiscal year</label><input id="fy" type="number" min={2000} max={2100} className="input" value={fy} onChange={e => setFy(+e.target.value)} /></div><div><label className="label" htmlFor="cu">Currency</label><select id="cu" className="input" value={cur} onChange={e => setCur(e.target.value)}>{['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'NGN'].map(c => <option key={c}>{c}</option>)}</select></div><button disabled={busy} className="btn-pink disabled:opacity-60">Create</button></form>{msg && <div className="mt-4"><Notice kind={msg.k}>{msg.t}</Notice></div>}</Panel>
    {error && <Notice kind="error">{error}</Notice>}
    {loading ? <Spinner /> : !budgets.length ? <Empty t="No budgets yet. Create your first one above." /> : <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{budgets.map(b => <Panel key={b.id}><div className="flex items-start justify-between"><div><Link href={`/app/budgets/${b.id}`} className="text-[18px] font-medium hover:text-pink">{b.name}</Link><div className="text-[13px] text-ink/50">FY{b.fiscal_year} · {b.currency}</div></div><button aria-label="Delete budget" onClick={() => del(b.id)} className="text-ink/30 hover:text-red-600"><Trash2 size={16} /></button></div><Link href={`/app/budgets/${b.id}`} className="btn-ghost mt-5 !py-2 text-[13px]">Open budget</Link></Panel>)}</div>}
  </>);
}
