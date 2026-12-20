'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Title, Kpi, Panel, Spinner, Empty, Notice, BudgetPicker, useBudgets, useBudgetData, useProfile, seedSample } from '@/components/app/kit';
import { monthly, totals, money, pct } from '@/lib/calc';

export default function Dashboard() {
  const { budgets, loading, reload, error } = useBudgets(); const [sel, setSel] = useState<string | null>(null);
  const { lines, actuals, loading: l2 } = useBudgetData(sel); const { profile, limits } = useProfile(); const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  useEffect(() => { if (!sel && budgets.length) setSel(budgets[0].id); }, [budgets, sel]);
  if (loading) return <Spinner />;
  async function sample() { setBusy(true); setErr(''); try { const id = await seedSample(); await reload(); setSel(id); } catch (e: any) { setErr(e.message); } setBusy(false); }
  const cur = budgets.find(b => b.id === sel)?.currency ?? 'USD';
  const done = new Set(actuals.map((a: any) => a.month)); const ytd = lines.filter((l: any) => done.has(l.month)); const t = totals(lines, actuals); const y = totals(ytd, actuals); const m = monthly(lines, actuals); const used = profile?.ai_credits_used ?? 0;
  return (<>
    <Title t={`Welcome${profile?.full_name ? `, ${profile.full_name.split(' ')[0]}` : ''}`} sub="Your financial position at a glance."><BudgetPicker budgets={budgets} value={sel} onChange={setSel} /></Title>
    {error && <div className="mb-4"><Notice kind="error">{error}. Have you run supabase/schema.sql in your project?</Notice></div>}
    {!budgets.length ? <Empty t="You haven’t created a budget yet."><div className="flex flex-wrap justify-center gap-3"><Link href="/app/budgets" className="btn-pink">Create a budget</Link><button onClick={sample} disabled={busy} className="btn-ghost">{busy ? 'Loading…' : 'Load sample data'}</button></div>{err && <div className="mt-4"><Notice kind="error">{err}</Notice></div>}</Empty> : l2 ? <Spinner /> : <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi l="Revenue to date" v={money(t.aRev, cur)} s={`${pct(y.bRev ? ((y.aRev - y.bRev) / y.bRev) * 100 : 0)} vs budget for the same months`} />
        <Kpi l="Expenses, actual" v={money(t.aExp, cur)} s={`Budget for same months ${money(y.bExp, cur)}`} />
        <Kpi l="Net result, actual" v={money(t.aNet, cur)} good={t.aNet >= 0} s={t.aNet >= 0 ? 'Profitable' : 'Loss-making'} />
        <Kpi l="AI credits used" v={`${used} / ${limits.aiCredits}`} s={`${(profile?.plan ?? 'trial')} plan`} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel><h2 className="mb-4 text-[16px] font-medium">Expenses by month</h2><div className="h-72"><ResponsiveContainer><BarChart data={m}><CartesianGrid strokeDasharray="3 3" stroke="#E8E8EF" /><XAxis dataKey="month" fontSize={12} /><YAxis fontSize={12} tickFormatter={v => `${v / 1000}k`} /><Tooltip formatter={(v: number) => money(v, cur)} /><Legend /><Bar dataKey="budget" fill="#FFC2D6" radius={[4, 4, 0, 0]} /><Bar dataKey="actual" fill="#F93576" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div></Panel>
        <Panel><h2 className="mb-4 text-[16px] font-medium">Revenue by month</h2><div className="h-72"><ResponsiveContainer><LineChart data={m}><CartesianGrid strokeDasharray="3 3" stroke="#E8E8EF" /><XAxis dataKey="month" fontSize={12} /><YAxis fontSize={12} tickFormatter={v => `${v / 1000}k`} /><Tooltip formatter={(v: number) => money(v, cur)} /><Legend /><Line dataKey="budgetRevenue" name="Budget" stroke="#8B7FB8" strokeDasharray="4 4" dot={false} /><Line dataKey="actualRevenue" name="Actual" stroke="#F93576" strokeWidth={2.5} dot={false} /></LineChart></ResponsiveContainer></div></Panel>
      </div></>}
  </>);
}
