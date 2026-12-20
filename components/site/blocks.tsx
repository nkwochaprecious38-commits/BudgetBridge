import Link from 'next/link';
import { ArrowRight, Sparkles, Layers, RefreshCw, LineChart, Brain, Users, ShieldCheck, Zap, Target } from 'lucide-react';
import { DashMock, Spark, Bars } from './mocks';
import { CheckDot } from './ui';

const ICONS = [Layers, RefreshCw, LineChart, Sparkles, Brain, Users, ShieldCheck, Zap, Target];
export const FeatureGrid = ({ items, cols = 3 }: { items: [string, string][]; cols?: 2 | 3 }) => (
  <div className={`grid gap-5 sm:grid-cols-2 ${cols === 3 ? 'lg:grid-cols-3' : ''}`}>
    {items.map(([t, d], i) => { const I = ICONS[i % ICONS.length]; return (
      <div key={t} className="card p-7 transition hover:-translate-y-1 hover:border-pink/40"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-pink-50 text-pink"><I size={20} /></span><h3 className="h3 mt-5">{t}</h3><p className="mt-2 text-[14px] leading-relaxed text-ink/65">{d}</p></div>); })}
  </div>
);
export const StatsRow = ({ items, dark }: { items: [string, string][]; dark?: boolean }) => (
  <div className={`grid grid-cols-2 gap-px overflow-hidden rounded-3xl ${({2:'lg:grid-cols-2',3:'lg:grid-cols-3',4:'lg:grid-cols-4'} as Record<number,string>)[items.length]} ${dark ? 'bg-white/10' : 'bg-line'}`}>
    {items.map(([a, b]) => <div key={a} className={`p-6 sm:p-8 ${dark ? 'bg-night' : 'bg-white'}`}><div className={`text-[26px] font-light leading-tight tracking-tight sm:text-[32px] ${dark ? 'text-white' : 'text-ink'}`}>{a}</div><div className={`mt-1 text-[13px] ${dark ? 'text-white/55' : 'text-ink/55'}`}>{b}</div></div>)}
  </div>
);
export function AltBlocks({ items }: { items: [string, string][] }) {
  return (
    <div className="space-y-20 sm:space-y-28">
      {items.map(([t, d], i) => (
        <div key={t} className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
          <div><div className="mb-3 text-[12px] font-semibold uppercase tracking-[.14em] text-pink">0{i + 1}</div><h3 className="h2 !text-[30px] sm:!text-[38px]">{t}</h3><p className="lede mt-4">{d}</p><Link href="/request-demo" className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-pink-600">See how it works<ArrowRight size={15} /></Link></div>
          <div className={`rounded-3xl p-6 sm:p-8 ${i % 2 ? 'bg-mist' : 'hero-bg'}`}>
            {i % 3 === 0 ? <DashMock title={t} a={['Consolidated', '$31.4M', '+4.2%']} b={['Variance', '+$1.9M', '+3.9%']} /> : i % 3 === 1 ? <div className="rounded-2xl bg-white p-5 shadow-2xl"><div className="mb-3 text-[11px] font-semibold">{t}</div><Bars n={9} h={120} /><div className="mt-4"><Spark h={50} /></div></div> : <div className="space-y-3 rounded-2xl bg-white p-5 shadow-2xl">{['Revenue', 'COGS', 'Gross margin', 'Opex', 'EBITDA'].map((r, k) => <div key={r} className="flex items-center gap-3 text-[11px]"><span className="w-20 font-medium">{r}</span><div className="h-2 flex-1 rounded bg-line"><div className="h-full rounded bg-pink" style={{ width: `${90 - k * 15}%` }} /></div><span className="w-14 text-right">${(9 - k * 1.4).toFixed(1)}M</span></div>)}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}
export const Quote = ({ q, by = 'Finance leader, BudgetBridge customer' }: { q: string; by?: string }) => (
  <section className="py-20"><div className="wrap"><div className="card mx-auto max-w-4xl p-8 text-center sm:p-14"><p className="text-[24px] font-light leading-snug tracking-tight sm:text-[34px]">“{q}”</p><p className="mt-6 text-[13px] text-ink/50">{by}</p></div></div></section>
);
export const Pillars = ({ items }: { items: [string, string][] }) => (
  <div className="grid gap-5 md:grid-cols-3">{items.map(([t, d]) => <div key={t} className="rounded-3xl bg-mist p-7"><CheckDot /><h4 className="mt-4 text-[18px] font-medium">{t}</h4><p className="mt-2 text-[14px] text-ink/65">{d}</p></div>)}</div>
);
