'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Check, Minus } from 'lucide-react';
import { PLANS, payLink } from '@/lib/plans';
import { CheckDot } from './ui';
import { DashMock } from './mocks';
import { supabaseBrowser } from '@/lib/supabase/client';

/** Pay links carry the signed-in user's id so the verified Stripe webhook can attribute the payment. */
function useUser() {
  const [u, setU] = useState<{ id: string; email: string } | null>(null);
  useEffect(() => { supabaseBrowser().auth.getUser().then(({ data }) => data.user && setU({ id: data.user.id, email: data.user.email ?? '' })); }, []);
  return u;
}
export function PlanCards() {
  const u = useUser();
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {PLANS.map(p => (
        <div key={p.id} className={`relative rounded-3xl border bg-white p-7 shadow-card ${p.popular ? 'border-pink shadow-pop lg:-mt-3 lg:pb-10' : 'border-line'}`}>
          {p.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-pink px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-white">Most popular</span>}
          <div className="flex items-center gap-3"><span className="rounded-full bg-ink px-3 py-1 text-[11px] font-medium text-white">BridgeOS</span><span className={`text-[26px] font-light tracking-tight ${p.popular ? 'text-pink' : 'text-violet'}`}>{p.name}</span></div>
          <div className="mt-6 flex items-baseline gap-1"><span className="text-[46px] font-light tracking-tight">${p.price}</span><span className="text-[14px] text-ink/50">/ month</span></div>
          <p className="mt-1 text-[13px] text-ink/55">{p.tag}</p>
          <a href={payLink(p.link, u?.id, u?.email)} className={`mt-6 w-full ${p.popular ? 'btn-pink' : 'btn-ghost'}`}>Get {p.name}</a>
          <ul className="mt-6 divide-y divide-line">{p.features.map(f => <li key={f} className="flex items-center gap-3 py-3 text-[14px]"><CheckDot />{f}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}
const ROWS: [string, string | boolean | number, string | boolean | number, string | boolean | number][] = [
  ['Reporting', true, true, true], ['Planning & budgeting', true, true, true], ['Dashboards', true, true, true], ['Integrations', 1, 3, 10], ['Users', 2, 5, 15], ['Active budgets', 3, 10, 'Unlimited'], ['AI credits / month', 50, 250, 1000],
  ['Data mapper', true, true, true], ['Lookups', true, true, true], ['Workflows & approvals', true, true, true], ['File boxes (CSV / Excel import)', true, true, true], ['Version control', true, true, true], ['AI Suite', true, true, true], ['AI Connector', true, true, true],
  ['Permissions by role', true, true, true], ['Allocations', true, true, true], ['Custom reports', true, true, true], ['Scenario forecasting', false, true, true], ['Currency translation', false, true, true], ['Intercompany eliminations', false, false, true], ['Multi-entity consolidation', false, false, true],
  ['Priority support', false, true, true], ['Dedicated success manager', false, false, true],
];
export function CompareTable() {
  const cell = (v: any) => v === true ? <Check className="mx-auto text-pink" size={16} strokeWidth={3} /> : v === false ? <Minus className="mx-auto text-ink/25" size={16} /> : <span className="text-[14px]">{v}</span>;
  return (
    <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-center">
      <thead><tr className="text-[13px]"><th className="py-4 text-left font-semibold">Feature</th>{PLANS.map(p => <th key={p.id} className="px-2 py-4 font-semibold">{p.name}<div className="mt-1 text-[11px] font-normal text-ink/50">${p.price}/mo</div></th>)}</tr></thead>
      <tbody>{ROWS.map(([f, a, b, c], i) => <tr key={f} className={i % 2 ? '' : 'bg-mist/70'}><td className="rounded-l-xl px-4 py-3.5 text-left text-[14px]">{f}</td><td>{cell(a)}</td><td>{cell(b)}</td><td className="rounded-r-xl">{cell(c)}</td></tr>)}</tbody>
    </table></div>
  );
}
const BUILD = [['13-week cash flow forecast', 'Cash stays $8.1M above covenant', ['Cash today', '$12.4M', '+2.1%'], ['Covenant headroom', '$8.1M', '+0.4M']], ['Budget vs. actual dashboard', 'Opex $0.9M under budget, Q3 YTD', ['Opex YTD', '$14.2M', '-6%'], ['Under budget', '$0.9M', '+0.9M']], ['Headcount planning app', '159 FTEs by Dec 31, up 14 from today', ['FTEs', '159', '+14'], ['Open reqs', '9', '-3']], ['Sales commission calculator', 'E. Brooks earns $113,280 at 112% of quota', ['Quota', '112%', '+12%'], ['Payout', '$113K', '+8%']], ['Customer profitability dashboard', 'One account runs at 6% margin vs. 31% average', ['Avg margin', '31%', '+2%'], ['Lowest', '6%', '-4%']], ['Your next workflow', 'Live in 2–4 weeks, on your own data', ['Time to live', '2–4 wks', ''], ['Your data', '100%', '']]] as const;
export function WhatFirst() {
  const [i, setI] = useState(0); const b = BUILD[i];
  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      <div className="flex flex-wrap gap-2 lg:flex-col">{BUILD.map((x, n) => <button key={x[0]} onClick={() => setI(n)} className={`rounded-xl border px-4 py-3 text-left text-[14px] font-medium transition ${n === i ? 'border-pink bg-pink-50' : 'border-line hover:border-pink/50'}`}>{x[0]}</button>)}</div>
      <div key={i} className="reveal hero-bg rounded-3xl p-6 text-white sm:p-10"><h3 className="mb-6 text-[26px] font-light tracking-tight sm:text-[34px]">{b[1]}</h3><div className="max-w-lg"><DashMock title={b[0]} a={[...b[2]]} b={[...b[3]]} /></div></div>
    </div>
  );
}
