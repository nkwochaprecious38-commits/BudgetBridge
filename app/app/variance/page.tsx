'use client';
import { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from 'recharts';
import { Title, Panel, Spinner, Empty, BudgetPicker, useBudgets, useBudgetData } from '@/components/app/kit';
import { variance, money, pct } from '@/lib/calc';

export default function Variance() {
  const { budgets, loading } = useBudgets(); const [sel, setSel] = useState<string | null>(null); const { lines, actuals, loading: l2 } = useBudgetData(sel);
  useEffect(() => { if (!sel && budgets.length) setSel(budgets[0].id); }, [budgets, sel]);
  if (loading) return <Spinner />; if (!budgets.length) return <><Title t="Variance analysis" /><Empty t="Create a budget and record actuals to see variance." /></>;
  // Compare like with like: only budget months that have actuals.
  const done = new Set(actuals.map((a: any) => a.month)); const rows = variance(lines.filter((l: any) => done.has(l.month)), actuals);
  return (<>
    <Title t="Variance analysis" sub="Budget vs. actual for months with recorded actuals. Positive variance is favourable (more revenue or less cost)."><BudgetPicker budgets={budgets} value={sel} onChange={setSel} /></Title>
    {l2 ? <Spinner /> : !rows.length ? <Empty t="No actuals recorded yet for this budget." /> : <>
      <Panel className="mb-6"><div className="h-72"><ResponsiveContainer><BarChart data={rows}><CartesianGrid strokeDasharray="3 3" stroke="#E8E8EF" /><XAxis dataKey="category" fontSize={12} /><YAxis fontSize={12} tickFormatter={v => `${v / 1000}k`} /><Tooltip formatter={(v: number) => money(v)} /><Bar dataKey="variance" radius={[4, 4, 0, 0]}>{rows.map(r => <Cell key={r.category} fill={r.variance >= 0 ? '#10B981' : '#F93576'} />)}</Bar></BarChart></ResponsiveContainer></div></Panel>
      <Panel className="overflow-x-auto"><table className="w-full min-w-[560px] text-left text-[14px]"><thead className="text-[12px] text-ink/50"><tr><th className="pb-3">Category</th><th className="text-right">Budget</th><th className="text-right">Actual</th><th className="text-right">Variance</th><th className="text-right">%</th></tr></thead><tbody className="divide-y divide-line">{rows.map(r => <tr key={r.category}><td className="py-2.5 font-medium">{r.category} <span className="text-[11px] text-ink/40">{r.revenue ? 'revenue' : 'expense'}</span></td><td className="text-right">{money(r.budget)}</td><td className="text-right">{money(r.actual)}</td><td className={`text-right font-medium ${r.variance >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>{money(r.variance)}</td><td className={`text-right ${r.variance >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>{pct(r.variancePct)}</td></tr>)}</tbody></table></Panel></>}
  </>);
}
