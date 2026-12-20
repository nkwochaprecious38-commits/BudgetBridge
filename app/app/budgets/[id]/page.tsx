'use client';
import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { Title, Panel, Spinner, Notice, useBudgetData } from '@/components/app/kit';
import { MONTHS, money } from '@/lib/calc';
import { z } from 'zod';

const Line = z.object({ category: z.string().trim().min(1, 'Category is required').max(80), department: z.string().trim().min(1).max(80), month: z.coerce.number().int().min(1).max(12), amount: z.coerce.number().finite() });
export default function BudgetDetail({ params }: { params: { id: string } }) {
  const { lines, loading, error, reload } = useBudgetData(params.id);
  const [f, setF] = useState({ category: '', department: 'General', month: 1, amount: '' }); const [msg, setMsg] = useState<{ k: 'error' | 'ok'; t: string } | null>(null);
  async function add(e: React.FormEvent) {
    e.preventDefault(); const p = Line.safeParse(f); if (!p.success) return setMsg({ k: 'error', t: p.error.issues[0].message });
    const sb = supabaseBrowser(); const { data: { user } } = await sb.auth.getUser();
    const { error } = await sb.from('bb_budget_lines').insert({ ...p.data, budget_id: params.id, user_id: user!.id });
    if (error) setMsg({ k: 'error', t: error.message }); else { setMsg({ k: 'ok', t: 'Line added.' }); setF({ ...f, amount: '' }); reload(); }
  }
  async function del(id: string) { const { error } = await supabaseBrowser().from('bb_budget_lines').delete().eq('id', id); if (error) setMsg({ k: 'error', t: error.message }); else reload(); }
  const total = lines.reduce((s, l) => s + Number(l.amount), 0);
  return (<>
    <Title t="Budget lines" sub="Revenue categories are detected by names beginning with Revenue, Sales or Income; everything else is treated as expense." />
    <Panel className="mb-6"><form onSubmit={add} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.5fr_1.2fr_1fr_1fr_auto] lg:items-end">
      <div><label className="label" htmlFor="c">Category</label><input id="c" className="input" value={f.category} onChange={e => setF({ ...f, category: e.target.value })} placeholder="Payroll" /></div>
      <div><label className="label" htmlFor="d">Department</label><input id="d" className="input" value={f.department} onChange={e => setF({ ...f, department: e.target.value })} /></div>
      <div><label className="label" htmlFor="m">Month</label><select id="m" className="input" value={f.month} onChange={e => setF({ ...f, month: +e.target.value })}>{MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</select></div>
      <div><label className="label" htmlFor="a">Amount</label><input id="a" type="number" step="0.01" className="input" value={f.amount} onChange={e => setF({ ...f, amount: e.target.value })} /></div>
      <button className="btn-pink">Add line</button></form>{msg && <div className="mt-4"><Notice kind={msg.k}>{msg.t}</Notice></div>}</Panel>
    {error && <Notice kind="error">{error}</Notice>}
    {loading ? <Spinner /> : <Panel className="overflow-x-auto"><table className="w-full min-w-[560px] text-left text-[14px]"><thead className="text-[12px] text-ink/50"><tr><th className="pb-3">Category</th><th>Department</th><th>Month</th><th className="text-right">Amount</th><th /></tr></thead><tbody className="divide-y divide-line">{lines.map(l => <tr key={l.id}><td className="py-2.5 font-medium">{l.category}</td><td>{l.department}</td><td>{MONTHS[l.month - 1]}</td><td className="text-right">{money(Number(l.amount))}</td><td className="text-right"><button aria-label="Delete line" onClick={() => del(l.id)} className="text-ink/30 hover:text-red-600"><Trash2 size={14} /></button></td></tr>)}</tbody><tfoot><tr className="border-t-2 border-ink/10 font-medium"><td className="pt-3" colSpan={3}>Total of all lines</td><td className="pt-3 text-right">{money(total)}</td><td /></tr></tfoot></table>{!lines.length && <p className="py-8 text-center text-ink/50">No lines yet. Add one above.</p>}</Panel>}
  </>);
}
