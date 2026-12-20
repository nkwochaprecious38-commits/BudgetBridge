'use client';
import { useCallback, useEffect, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { limitsFor } from '@/lib/plans';

export type Budget = { id: string; name: string; fiscal_year: number; currency: string; status: string };
export const Title = ({ t, sub, children }: { t: string; sub?: string; children?: React.ReactNode }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-[28px] font-medium tracking-tight sm:text-[32px]">{t}</h1>{sub && <p className="mt-1 text-[14px] text-ink/55">{sub}</p>}</div>{children}</div>);
export const Panel = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => <div className={`rounded-3xl border border-line bg-white p-6 shadow-sm ${className}`}>{children}</div>;
export const Kpi = ({ l, v, s, good }: { l: string; v: string; s?: string; good?: boolean }) => <Panel><div className="text-[12px] text-ink/50">{l}</div><div className="mt-1 text-[28px] font-light tracking-tight">{v}</div>{s && <div className={`text-[12px] ${good === undefined ? 'text-ink/45' : good ? 'text-emerald-600' : 'text-red-600'}`}>{s}</div>}</Panel>;
export const Spinner = () => <div className="grid place-items-center py-20"><div className="h-8 w-8 animate-spin rounded-full border-4 border-pink/20 border-t-pink" /></div>;
export const Notice = ({ kind = 'info', children }: { kind?: 'info' | 'error' | 'ok'; children: React.ReactNode }) => <div role={kind === 'error' ? 'alert' : 'status'} className={`rounded-xl px-4 py-3 text-[13px] ${kind === 'error' ? 'bg-red-50 text-red-700' : kind === 'ok' ? 'bg-emerald-50 text-emerald-800' : 'bg-pink-50 text-pink-600'}`}>{children}</div>;
export const Empty = ({ t, children }: { t: string; children?: React.ReactNode }) => <Panel className="py-14 text-center"><p className="text-[15px] text-ink/60">{t}</p>{children && <div className="mt-5">{children}</div>}</Panel>;

export function useProfile() {
  const [p, setP] = useState<any>(null);
  const load = useCallback(async () => { const sb = supabaseBrowser(); const { data: { user } } = await sb.auth.getUser(); if (!user) return; const { data } = await sb.from('bb_profiles').select('*').eq('id', user.id).maybeSingle(); setP({ ...(data ?? { plan: 'trial', ai_credits_used: 0 }), id: user.id, email: user.email }); }, []);
  useEffect(() => { load(); }, [load]);
  return { profile: p, reload: load, limits: limitsFor(p?.plan ?? 'trial') };
}
/** Loads budgets, and the lines/actuals of the selected budget. All queries run as the signed-in user, so RLS applies. */
export function useBudgets() {
  const [budgets, setBudgets] = useState<Budget[]>([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  const reload = useCallback(async () => { const { data, error } = await supabaseBrowser().from('bb_budgets').select('*').order('created_at', { ascending: false }); if (error) setError(error.message); else setBudgets(data as Budget[]); setLoading(false); }, []);
  useEffect(() => { reload(); }, [reload]);
  return { budgets, loading, error, reload };
}
export function useBudgetData(id: string | null) {
  const [lines, setLines] = useState<any[]>([]); const [actuals, setActuals] = useState<any[]>([]); const [loading, setLoading] = useState(false); const [error, setError] = useState('');
  const reload = useCallback(async () => {
    if (!id) { setLines([]); setActuals([]); return; } setLoading(true);
    const sb = supabaseBrowser();
    const [l, a] = await Promise.all([sb.from('bb_budget_lines').select('*').eq('budget_id', id).order('month'), sb.from('bb_actuals').select('*').eq('budget_id', id).order('month')]);
    if (l.error || a.error) setError((l.error || a.error)!.message); else { setLines(l.data ?? []); setActuals(a.data ?? []); setError(''); } setLoading(false);
  }, [id]);
  useEffect(() => { reload(); }, [reload]);
  return { lines, actuals, loading, error, reload };
}
export function BudgetPicker({ budgets, value, onChange }: { budgets: Budget[]; value: string | null; onChange: (id: string) => void }) {
  if (!budgets.length) return null;
  return <select aria-label="Budget" className="input !w-auto" value={value ?? ''} onChange={e => onChange(e.target.value)}>{budgets.map(b => <option key={b.id} value={b.id}>{b.name} · FY{b.fiscal_year}</option>)}</select>;
}
export async function seedSample(name = 'FY Sample Budget') {
  const sb = supabaseBrowser(); const { data: { user } } = await sb.auth.getUser(); if (!user) throw new Error('Not signed in');
  const { data: b, error } = await sb.from('bb_budgets').insert({ user_id: user.id, name, fiscal_year: new Date().getFullYear(), status: 'active' }).select().single();
  if (error) throw new Error(error.message);
  const cats: [string, string, number][] = [['Revenue', 'Sales', 400000], ['Payroll', 'Operations', 210000], ['Marketing', 'Marketing', 42000], ['Software', 'IT', 18000], ['Rent', 'Operations', 26000], ['Travel', 'Sales', 9000]];
  const lines: any[] = [], acts: any[] = [];
  cats.forEach(([c, d, base]) => { for (let m = 1; m <= 12; m++) { const bud = Math.round(base * (1 + m * 0.012)); lines.push({ budget_id: b.id, user_id: user.id, category: c, department: d, month: m, amount: bud }); if (m <= 6) acts.push({ budget_id: b.id, user_id: user.id, category: c, department: d, month: m, amount: Math.round(bud * (c === 'Revenue' ? 0.96 + (m % 3) * 0.03 : 0.97 + (m % 4) * 0.025)), source: 'sample' }); } });
  const r1 = await sb.from('bb_budget_lines').insert(lines); if (r1.error) throw new Error(r1.error.message);
  const r2 = await sb.from('bb_actuals').insert(acts); if (r2.error) throw new Error(r2.error.message);
  return b.id as string;
}
