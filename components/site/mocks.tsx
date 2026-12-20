import { Bot } from 'lucide-react';
import { SOURCES } from '@/lib/content';

export function Spark({ w = 300, h = 80, color = '#F93576', d }: { w?: number; h?: number; color?: string; d?: number[] }) {
  const pts = d ?? [20, 24, 22, 30, 28, 36, 34, 42, 40, 52, 50, 60];
  const max = Math.max(...pts), min = Math.min(...pts);
  const xy = pts.map((v, i) => [(i / (pts.length - 1)) * w, h - 6 - ((v - min) / (max - min || 1)) * (h - 14)]);
  const line = xy.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" preserveAspectRatio="none">
      <defs><linearGradient id={`g${color.slice(1)}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={color} stopOpacity=".25" /><stop offset="1" stopColor={color} stopOpacity="0" /></linearGradient></defs>
      <path d={`${line} L${w},${h} L0,${h} Z`} fill={`url(#g${color.slice(1)})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
export function Bars({ n = 8, h = 70 }: { n?: number; h?: number }) {
  return <div className="flex items-end gap-1.5" style={{ height: h }}>{Array.from({ length: n }).map((_, i) => <div key={i} className="flex-1 rounded-t-md" style={{ height: `${28 + i * (68 / n)}%`, background: i === n - 1 ? '#F93576' : '#FFC2D6' }} />)}</div>;
}
/** Phone-style hero card ("CFO asks...") */
export function PhoneCard() {
  return (
    <div className="animate-floaty mx-auto w-[270px] overflow-hidden text-ink rounded-[28px] bg-white shadow-2xl ring-1 ring-white/20">
      <div className="m-2.5 rounded-2xl bg-gradient-to-br from-pink-100 to-[#FFB9CF] p-4 pb-5">
        <div className="mb-2 flex items-center justify-between text-[8px] font-medium text-pink-600"><span>Board pack</span><span className="rounded bg-white/70 px-1.5 py-0.5">Ready to present</span></div>
        <div className="rounded-xl bg-white p-3 shadow-card">
          <div className="text-[9px] text-ink/50">Monthly board pack</div>
          <div className="text-[22px] font-medium leading-none">24 pages</div>
          <div className="mb-2 text-[8px] text-ink/45">22 linked pages · refreshed today</div>
          <Bars n={7} h={46} />
        </div>
      </div>
      <div className="px-4 pb-5 pt-1">
        <div className="mb-1 flex items-center gap-2"><span className="grid h-6 w-6 place-items-center rounded-full bg-violet text-[9px] font-semibold text-white">CF</span><span className="text-[11px] font-semibold">CFO</span></div>
        <p className="text-[13px] leading-snug">Send me the board pack every month, ready to present</p>
      </div>
    </div>
  );
}
/** Dashboard mock used inside solution cards */
export function DashMock({ title, a, b }: { title: string; a: string[]; b: string[] }) {
  return (
    <div className="grid grid-cols-[40px_1fr] overflow-hidden rounded-xl bg-white text-ink shadow-2xl ring-1 ring-black/5">
      <div className="space-y-2 bg-ink px-2.5 py-3">{[0, 1, 2, 3, 4].map(i => <div key={i} className={`h-4 w-4 rounded ${i === 1 ? 'bg-pink' : 'bg-white/20'}`} />)}</div>
      <div className="p-3">
        <div className="mb-2 flex items-center justify-between text-[9px] font-medium"><span>{title}</span><span className="rounded bg-pink-50 px-1.5 py-0.5 text-pink-600">Live</span></div>
        <div className="mb-2 grid grid-cols-2 gap-2">
          {[a, b].map(k => <div key={k[0]} className="rounded-lg border border-line p-2"><div className="text-[8px] text-ink/50">{k[0]}</div><div className="text-[15px] font-medium leading-tight">{k[1]}</div><div className="text-[8px] text-emerald-600">{k[2]}</div></div>)}
        </div>
        <div className="rounded-lg border border-line p-2"><div className="mb-1 text-[8px] text-ink/50">Trend: actual · forecast · budget</div><Spark h={56} /></div>
      </div>
    </div>
  );
}
/** Animated "sources -> BridgeOS -> consolidated P&L" diagram */
export function Consolidation() {
  return (
    <div className="grid items-center gap-6 lg:grid-cols-[auto_1fr_1.15fr]">
      <ul className="space-y-2">
        {SOURCES.map(([n, s]) => (
          <li key={n} className="flex w-[180px] items-center gap-2 rounded-lg border border-white/10 bg-white/95 px-2.5 py-1.5 text-ink shadow">
            <span className="grid h-6 w-6 place-items-center rounded bg-ink text-[8px] font-bold text-white">{n.slice(0, 2).toUpperCase()}</span>
            <span className="leading-tight"><span className="block text-[11px] font-semibold">{n}</span><span className="block text-[9px] text-ink/55">{s}</span></span>
          </li>
        ))}
      </ul>
      <div className="relative hidden h-[300px] lg:block">
        <svg viewBox="0 0 220 300" className="absolute inset-0 h-full w-full">
          {SOURCES.map((_, i) => <path key={i} d={`M0,${19 + i * 37.5} C90,${19 + i * 37.5} 90,150 150,150`} fill="none" stroke="#F93576" strokeOpacity=".55" strokeWidth="1.2" strokeDasharray="3 5" className="animate-dash" />)}
        </svg>
        <div className="absolute right-0 top-1/2 grid h-[120px] w-[120px] -translate-y-1/2 place-items-center rounded-full bg-white shadow-pop ring-8 ring-white/10"><div className="grid h-14 w-14 place-items-center rounded-xl bg-ink"><span className="text-[22px] font-bold text-pink">B</span></div></div>
        <span className="absolute left-6 top-1 flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] text-white ring-1 ring-white/20"><Bot size={11} className="text-pink" />Intercompany Reconciliation agent</span>
        <span className="absolute bottom-1 left-6 flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] text-white ring-1 ring-white/20"><Bot size={11} className="text-pink" />Bank Reconciliation agent</span>
      </div>
      <div className="rounded-xl bg-white p-4 text-ink shadow-2xl">
        <div className="flex justify-between text-[10px] font-semibold"><span>Group P&L · Consolidated</span><span className="text-emerald-600">● AI consolidating…</span></div>
        <div className="mt-2 text-[10px] text-ink/50">Revenue, month to date · USD</div>
        <div className="text-[30px] font-medium leading-none">$31.4M</div>
        <Spark h={46} />
        <div className="mt-2 space-y-2.5">{[['US Inc.', 70, '$19.8M'], ['Canada', 24, '$7.3M'], ['UK Ltd.', 14, '$4.3M'], ['DE GmbH', 2, '$0.0M']].map(([n, w, v]) => <div key={n as string} className="flex items-center gap-3 text-[10px]"><span className="w-14 font-medium">{n}</span><div className="h-1.5 flex-1 rounded bg-line"><div className="h-full rounded bg-ink" style={{ width: `${w}%` }} /></div><span className="w-12 text-right font-medium">{v}</span></div>)}</div>
        <div className="mt-3 flex justify-between border-t border-line pt-2 text-[9px] text-pink-600"><span>Traced to source</span><span>Finance-owned access</span><span>Audit trail</span></div>
      </div>
    </div>
  );
}
