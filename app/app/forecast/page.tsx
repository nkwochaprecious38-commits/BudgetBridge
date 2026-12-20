'use client';
import { useEffect, useState, useCallback } from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from 'recharts';
import { supabaseBrowser } from '@/lib/supabase/client';
import { Title, Panel, Spinner, Empty, Kpi, Notice, BudgetPicker, useBudgets, useBudgetData } from '@/components/app/kit';
import { forecast, money } from '@/lib/calc';

export default function Forecast() {
  const { budgets, loading } = useBudgets(); const [sel, setSel] = useState<string | null>(null); const { lines, actuals, loading: l2 } = useBudgetData(sel);
  const [g, setG] = useState(0); const [c, setC] = useState(0); const [name, setName] = useState(''); const [saved, setSaved] = useState<any[]>([]); const [msg, setMsg] = useState<{ k: 'error' | 'ok'; t: string } | null>(null);
  useEffect(() => { if (!sel && budgets.length) setSel(budgets[0].id); }, [budgets, sel]);
  const loadSaved = useCallback(async () => { if (!sel) return; const { data } = await supabaseBrowser().from('bb_forecasts').select('*').eq('budget_id', sel).order('created_at', { ascending: false }); setSaved(data ?? []); }, [sel]);
  useEffect(() => { loadSaved(); }, [loadSaved]);
  if (loading) return <Spinner />; if (!budgets.length) return <><Title t="Scenario forecast" /><Empty t="Create a budget first." /></>;
  const f = forecast(lines, actuals, g, c); const base = forecast(lines, actuals, 0, 0);
  async function save() {
    const sb = supabaseBrowser(); const { data: { user } } = await sb.auth.getUser();
    const { error } = await sb.from('bb_forecasts').insert({ user_id: user!.id, budget_id: sel, name: name || `Scenario ${g}% / ${c}%`, growth_pct: g, cost_change_pct: c, result: { revenue: f.revenue, expense: f.expense, net: f.net } });
    if (error) setMsg({ k: 'error', t: error.message }); else { setMsg({ k: 'ok', t: 'Scenario saved.' }); setName(''); loadSaved(); }
  }
  return (<>
    <Title t="Scenario forecast" sub="Closed months use actuals; open months use the budget adjusted by your assumptions."><BudgetPicker budgets={budgets} value={sel} onChange={setSel} /></Title>
    {l2 ? <Spinner /> : <>
      <div className="mb-6 grid gap-4 sm:grid-cols-3"><Kpi l="Full-year revenue" v={money(f.revenue)} s={`${money(f.revenue - base.revenue)} vs baseline`} good={f.revenue >= base.revenue} /><Kpi l="Full-year expenses" v={money(f.expense)} s={`${money(f.expense - base.expense)} vs baseline`} good={f.expense <= base.expense} /><Kpi l="Full-year net" v={money(f.net)} s={`${money(f.net - base.net)} vs baseline`} good={f.net >= base.net} /></div>
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <Panel><h2 className="mb-5 text-[16px] font-medium">Assumptions</h2>
          <label className="label" htmlFor="g">Revenue change for open months: <b>{g}%</b></label><input id="g" type="range" min={-30} max={50} value={g} onChange={e => setG(+e.target.value)} className="w-full accent-pink" />
          <label className="label mt-5" htmlFor="c">Cost change for open months: <b>{c}%</b></label><input id="c" type="range" min={-30} max={50} value={c} onChange={e => setC(+e.target.value)} className="w-full accent-pink" />
          <input aria-label="Scenario name" className="input mt-6" placeholder="Scenario name" value={name} onChange={e => setName(e.target.value)} /><button onClick={save} className="btn-pink mt-3 w-full">Save scenario</button>{msg && <div className="mt-3"><Notice kind={msg.k}>{msg.t}</Notice></div>}</Panel>
        <Panel><div className="h-80"><ResponsiveContainer><AreaChart data={f.rows}><CartesianGrid strokeDasharray="3 3" stroke="#E8E8EF" /><XAxis dataKey="month" fontSize={12} /><YAxis fontSize={12} tickFormatter={v => `${v / 1000}k`} /><Tooltip formatter={(v: number) => money(v)} /><Legend /><Area dataKey="revenue" stroke="#F93576" fill="#F9357633" name="Revenue" /><Area dataKey="expense" stroke="#8B7FB8" fill="#8B7FB833" name="Expenses" /></AreaChart></ResponsiveContainer></div></Panel>
      </div>
      {!!saved.length && <Panel className="mt-6"><h2 className="mb-3 text-[16px] font-medium">Saved scenarios</h2><div className="divide-y divide-line">{saved.map(s => <div key={s.id} className="flex flex-wrap justify-between gap-2 py-3 text-[14px]"><span className="font-medium">{s.name} <span className="text-[12px] text-ink/45">rev {s.growth_pct}% · cost {s.cost_change_pct}%</span></span><span>Net {money(s.result?.net ?? 0)}</span></div>)}</div></Panel>}</>}
  </>);
}
