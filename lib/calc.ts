/** Deterministic financial calculations. No AI is involved in any number shown to the user. */
export type Row = { category: string; department?: string; month: number; amount: number | string };
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const REVENUE = /^(revenue|sales|income|subscription|services revenue)/i;
export const isRevenue = (c: string) => REVENUE.test(c.trim());
const n = (v: number | string) => Number(v) || 0;
export const money = (v: number, cur = 'USD') => new Intl.NumberFormat('en-US', { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(v);
export const pct = (v: number) => `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`;

export function variance(budget: Row[], actual: Row[]) {
  const cats = new Map<string, { category: string; budget: number; actual: number }>();
  for (const r of budget) { const c = cats.get(r.category) ?? { category: r.category, budget: 0, actual: 0 }; c.budget += n(r.amount); cats.set(r.category, c); }
  for (const r of actual) { const c = cats.get(r.category) ?? { category: r.category, budget: 0, actual: 0 }; c.actual += n(r.amount); cats.set(r.category, c); }
  return [...cats.values()].map(c => {
    const rev = isRevenue(c.category);
    const diff = rev ? c.actual - c.budget : c.budget - c.actual; // positive = favourable
    return { ...c, revenue: rev, variance: diff, variancePct: c.budget ? (diff / Math.abs(c.budget)) * 100 : 0 };
  }).sort((a, b) => a.category.localeCompare(b.category));
}
export function monthly(budget: Row[], actual: Row[]) {
  return MONTHS.map((m, i) => {
    const sum = (rows: Row[], rev: boolean) => rows.filter(r => r.month === i + 1 && isRevenue(r.category) === rev).reduce((s, r) => s + n(r.amount), 0);
    return { month: m, budget: sum(budget, false), actual: sum(actual, false), budgetRevenue: sum(budget, true), actualRevenue: sum(actual, true) };
  });
}
export function totals(budget: Row[], actual: Row[]) {
  const s = (rows: Row[], rev: boolean) => rows.filter(r => isRevenue(r.category) === rev).reduce((t, r) => t + n(r.amount), 0);
  const bRev = s(budget, true), bExp = s(budget, false), aRev = s(actual, true), aExp = s(actual, false);
  return { bRev, bExp, aRev, aExp, bNet: bRev - bExp, aNet: aRev - aExp };
}
/** Months with actuals use actuals; remaining months use budget adjusted by the scenario. */
export function forecast(budget: Row[], actual: Row[], growthPct: number, costPct: number) {
  const actMonths = new Set(actual.map(a => a.month));
  const rows = MONTHS.map((m, i) => {
    const mo = i + 1; const closed = actMonths.has(mo);
    const pick = (rev: boolean) => (closed ? actual : budget).filter(r => r.month === mo && isRevenue(r.category) === rev).reduce((t, r) => t + n(r.amount), 0);
    const revenue = pick(true) * (closed ? 1 : 1 + growthPct / 100);
    const expense = pick(false) * (closed ? 1 : 1 + costPct / 100);
    return { month: m, closed, revenue, expense, net: revenue - expense };
  });
  const sum = (k: 'revenue' | 'expense' | 'net') => rows.reduce((t, r) => t + r[k], 0);
  return { rows, revenue: sum('revenue'), expense: sum('expense'), net: sum('net') };
}
/** Minimal RFC-4180-ish CSV parser (quotes, commas, CRLF). */
export function parseCsv(text: string): string[][] {
  const out: string[][] = []; let row: string[] = [], cur = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(cur); cur = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); cur = ''; if (row.some(x => x.trim())) out.push(row); row = []; }
    else cur += c;
  }
  row.push(cur); if (row.some(x => x.trim())) out.push(row); return out;
}
