'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Star, Quote, PlusCircle, BarChart3, CalendarCheck, FileText, Wallet, Landmark, Download, ClipboardList, RefreshCw, Network, ShoppingCart, Lock, ListChecks, ScrollText, GitBranch, Shield } from 'lucide-react';
import { PROBLEMS, STORIES, QUOTES, STAT_TILES, LOGOS, INDUSTRY_STRIP, SOLUTION_TABS, STEPS } from '@/lib/content';
import { CheckDot } from './ui';
import { DashMock } from './mocks';
import { supabaseBrowser } from '@/lib/supabase/client';

const ICONS = [BarChart3, CalendarCheck, FileText, Wallet, Landmark, Download, ClipboardList, RefreshCw, Network, ShoppingCart];

export function LogoWall() {
  const a = [...QUOTES.slice(0, 3).map(q => ({ t: 'q', ...q })), ...LOGOS.slice(0, 4).map(l => ({ t: 'l', l })), ...STAT_TILES.slice(0, 2).map(s => ({ t: 's', s }))];
  const b = [...STAT_TILES.slice(2).map(s => ({ t: 's', s })), ...QUOTES.slice(3).map(q => ({ t: 'q', ...q })), ...LOGOS.slice(4).map(l => ({ t: 'l', l })), ...QUOTES.slice(0, 1).map(q => ({ t: 'q', ...q }))];
  const tile = (x: any, i: number) => x.t === 'l'
    ? <div key={i} className="grid h-[150px] w-[200px] shrink-0 place-items-center rounded-3xl bg-mist text-[22px] font-semibold tracking-tight text-ink/35">{x.l}</div>
    : x.t === 's'
      ? <div key={i} className="flex h-[150px] w-[260px] shrink-0 flex-col justify-between rounded-3xl bg-mist p-6"><div className="text-[34px] font-medium leading-none tracking-tight">{x.s[0]}</div><div><div className="text-[13px] text-ink/60">{x.s[1]}</div><div className="mt-1 text-[11px] font-medium text-ink/40">{x.s[2]}</div></div></div>
      : <div key={i} className="relative h-[150px] w-[420px] shrink-0 rounded-3xl bg-mist p-5"><Quote size={16} className="absolute right-5 top-4 text-pink/60" /><p className="line-clamp-3 text-[13px] leading-relaxed text-ink/80">“{x.q}”</p><div className="mt-3 flex items-center gap-2 text-[11px]"><span className="grid h-6 w-6 place-items-center rounded-full bg-pink-100 text-[9px] font-semibold text-pink-600">{x.n.slice(0, 2)}</span><span><b>{x.n}</b> <span className="text-ink/50">{x.r}</span></span></div></div>;
  return (
    <section className="overflow-hidden border-b border-line py-10"><div className="fade-x space-y-4">
      <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">{[...a, ...a].map(tile)}</div>
      <div className="flex w-max animate-marqueeR gap-4 hover:[animation-play-state:paused]">{[...b, ...b].map(tile)}</div>
    </div></section>
  );
}

export function ProblemTabs() {
  const [i, setI] = useState(0); const p = PROBLEMS[i];
  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
        {PROBLEMS.map((x, n) => { const I = ICONS[n]; return (
          <button key={x.id} onClick={() => setI(n)} className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-[14px] font-medium transition ${n === i ? 'bg-pink-50 text-ink' : 'text-ink/65 hover:bg-mist'}`}><I size={16} className={n === i ? 'text-pink' : 'text-ink/40'} />{x.label}</button>); })}
        <Link href="/request-demo" className="flex shrink-0 items-center gap-3 rounded-xl border border-line px-4 py-3 text-[14px] font-medium text-pink-600 transition hover:border-pink"><PlusCircle size={16} />Your workflow here</Link>
      </div>
      <div className="card overflow-hidden">
        <div className="hero-bg relative grid items-center gap-4 p-7 sm:grid-cols-[1fr_1.35fr] sm:p-9">
          <div><div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-white/10 ring-1 ring-white/20">{(() => { const I = ICONS[i]; return <I size={18} className="text-white" />; })()}</div><h3 className="text-[28px] font-medium leading-tight tracking-tight text-white sm:text-[32px]">{p.title}</h3></div>
          <div key={p.id} className="reveal"><DashMock title={`${p.label} · FY26`} a={p.kpiA} b={p.kpiB} /></div>
        </div>
        <div className="p-7 sm:p-9">
          <div className="mb-4 text-[11px] font-semibold uppercase tracking-[.12em] text-ink/45">Build on BridgeOS</div>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">{p.checks.map(c => <li key={c} className="flex items-center gap-3 text-[14px]"><CheckDot />{c}</li>)}</ul>
          <Link href="/request-demo" className="btn-pink mt-7">Build Your Finance Solution<ArrowRight size={16} /></Link>
        </div>
      </div>
    </div>
  );
}

export function StoryCarousel() {
  const [i, setI] = useState(0); const s = STORIES[i];
  useEffect(() => { const t = setInterval(() => setI(v => (v + 1) % STORIES.length), 7000); return () => clearInterval(t); }, []);
  return (
    <div>
      <div className="relative overflow-hidden rounded-[28px] bg-ink text-white shadow-card" style={{ minHeight: 420 }}>
        <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_30%,rgba(249,53,118,.55),transparent_70%),radial-gradient(50%_60%_at_100%_100%,rgba(124,108,255,.5),transparent_70%)]" />
        <div className="absolute bottom-0 right-8 hidden h-[88%] w-[34%] rounded-t-[200px] bg-gradient-to-b from-white/25 to-white/5 sm:block" />
        <div key={s.slug} className="reveal relative flex h-full min-h-[420px] flex-col justify-between p-8 sm:p-12">
          <div><div className="mb-3 text-[12px] font-medium text-white/70">✦ {s.tag}</div><div className="text-[34px] font-light leading-tight tracking-tight sm:text-[52px]">{s.big}</div>
            <div className="mt-9 grid max-w-xl gap-6 text-[13px] sm:grid-cols-2"><div><div className="text-white/50">Before</div><div className="mt-1 text-[15px] text-white/70 line-through decoration-white/30">{s.before}</div></div><div><div className="text-white/50">With BudgetBridge</div><div className="mt-1 text-[15px] font-medium">{s.after}</div></div></div>
            <p className="mt-5 max-w-md text-[14px] text-white/70">{s.body}</p></div>
          <div className="mt-6 flex items-end justify-between"><Link href={`/customers/${s.slug}`} className="btn bg-white text-ink hover:bg-pink hover:text-white">Read the story<ArrowRight size={15} /></Link><span className="text-[22px] font-semibold tracking-tight">{s.co}</span></div>
        </div>
      </div>
      <div className="mt-5 flex items-center gap-5">
        <span className="text-[12px] font-semibold">0{i + 1} <span className="text-ink/40">/ 0{STORIES.length}</span></span>
        <div className="flex h-[3px] flex-1 gap-2">{STORIES.map((_, n) => <button key={n} aria-label={`Story ${n + 1}`} onClick={() => setI(n)} className={`h-full flex-1 rounded ${n === i ? 'bg-pink' : 'bg-line'}`} />)}</div>
        <div className="flex gap-2">{[ChevronLeft, ChevronRight].map((I, n) => <button key={n} aria-label={n ? 'Next' : 'Previous'} onClick={() => setI((i + (n ? 1 : -1) + STORIES.length) % STORIES.length)} className="grid h-10 w-10 place-items-center rounded-full border border-line transition hover:border-pink hover:text-pink"><I size={16} /></button>)}</div>
      </div>
    </div>
  );
}

export function IndustryStrip() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {INDUSTRY_STRIP.map(([n, d, s]) => (
        <Link key={n} href={`/industries/${s}`} className="group flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-sm transition hover:-translate-y-0.5 hover:border-pink/50 hover:shadow-card">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-pink-50 text-pink"><BarChart3 size={15} /></span>
          <span className="leading-tight"><span className="block text-[13px] font-medium">{n}</span><span className="block text-[11px] text-ink/50">{d}</span></span>
        </Link>
      ))}
    </div>
  );
}

export function FoundationTabs() {
  const tabs = [['Sales', 'Pipeline & deals'], ['Customers', 'Accounts & renewals'], ['Operations', 'Inventory & supply'], ['People', 'Headcount & payroll'], ['Projects', 'Budgets & delivery']];
  const [i, setI] = useState(0);
  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-2">{tabs.map(([a, b], n) => <button key={a} onClick={() => setI(n)} className={`rounded-full border px-5 py-2.5 text-left text-[13px] transition ${n === i ? 'border-pink bg-pink/15 text-white' : 'border-white/15 text-white/70 hover:border-white/40'}`}><b className="font-medium">{a}</b> <span className="text-white/50">{b}</span></button>)}</div>
      <div key={i} className="reveal mt-6 grid items-center gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 sm:grid-cols-[1fr_1.3fr]">
        <div><h3 className="text-[24px] font-medium tracking-tight text-white">{['Sales Commission Automation', 'Renewal Forecast Tracker', 'Inventory Cost Monitor', 'Headcount Planning App', 'Project Margin Dashboard'][i]}</h3><p className="mt-2 text-[14px] text-white/60">{['Checked against the commission plan before every payout.', 'Renewals roll straight into the revenue forecast.', 'Stock value and purchase commitments by site.', 'Hires flow from the plan into the budget.', 'Delivery cost tracked against each project budget.'][i]}</p></div>
        <div className="rounded-xl bg-white p-4 text-ink"><div className="flex justify-between text-[11px] font-semibold"><span>{tabs[i][0]} · This quarter</span><span className="text-emerald-600">Within plan</span></div>{[['E. Brooks', 82, '$113,280'], ['M. Patel', 64, '$84,100'], ['S. Okoye', 51, '$61,950']].map(([n, w, v]) => <div key={n as string} className="mt-3 flex items-center gap-3 text-[11px]"><span className="w-16 font-medium">{n}</span><div className="h-2 flex-1 rounded bg-line"><div className="h-full rounded bg-pink" style={{ width: `${w}%` }} /></div><span className="w-16 text-right font-medium">{v}</span></div>)}</div>
      </div>
    </div>
  );
}

export function SolutionTabs() {
  const [i, setI] = useState(0); const t = SOLUTION_TABS[i];
  return (
    <div>
      <div className="flex flex-wrap gap-2">{SOLUTION_TABS.map((s, n) => <button key={s.k} onClick={() => setI(n)} className={`chip ${n === i ? 'chip-on' : ''}`}>{s.label}</button>)}</div>
      <div key={t.k} className="reveal card mt-6 grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-2">
        <div><h3 className="h2 !text-[30px] sm:!text-[36px]">{t.title}</h3><ul className="mt-6 space-y-3">{t.pts.map(p => <li key={p} className="flex items-center gap-3 text-[15px]"><CheckDot />{p}</li>)}</ul><Link href={t.href} className="btn-ghost mt-8">Explore {t.label}<ArrowRight size={15} /></Link></div>
        <div className="hero-bg rounded-2xl p-6"><DashMock title={`${t.label} workspace`} a={['Primary metric', '$48.3M', '+4.2%']} b={['Variance', '+$1.9M', '+3.9%']} /></div>
      </div>
    </div>
  );
}

export function Reviews() {
  return (
    <div className="grid gap-4 md:grid-cols-6">
      <div className="card p-7 md:col-span-4"><div className="text-[11px] font-semibold uppercase tracking-widest text-ink/40">Verified review</div><p className="mt-3 text-[26px] font-light leading-tight tracking-tight sm:text-[32px]">“BudgetBridge to us in one word? <span className="text-pink">Indispensable.</span>”</p><div className="mt-5 text-[13px]"><b>Carey W.</b> <span className="text-ink/50">CFO & Co-Founder, Active Wellness</span></div></div>
      <div className="card flex flex-col justify-center p-7 md:col-span-2"><div className="text-[44px] font-light leading-none">4.9</div><div className="mt-1 flex gap-0.5 text-pink">{[0, 1, 2, 3, 4].map(n => <Star key={n} size={14} fill="currentColor" />)}</div><div className="mt-2 text-[12px] text-ink/50">sample rating · replace with verified reviews</div></div>
      <div className="card p-7 md:col-span-2"><div className="font-serif text-[26px] font-bold">Sample publication</div><p className="mt-3 text-[18px] leading-snug">“Where CROs have a CRM, <span className="text-pink">CFOs have BudgetBridge.</span>”</p></div>
      <div className="card flex items-center gap-5 p-7 md:col-span-2"><div><div className="text-[40px] font-light leading-none">4.8</div><div className="flex gap-0.5 text-pink">{[0, 1, 2, 3, 4].map(n => <Star key={n} size={12} fill="currentColor" />)}</div><div className="mt-1 text-[11px] text-ink/50">sample rating</div></div><div className="flex gap-2">{['Sample badge', 'Sample badge'].map((b, i) => <span key={i} className="grid h-16 w-14 place-items-center rounded-lg bg-teal/15 text-center text-[8px] font-bold text-teal">{b}</span>)}</div></div>
      <div className="card p-7 md:col-span-2"><div className="text-[22px] font-light leading-tight">Award placeholder</div><div className="mt-3 text-[12px] font-semibold text-pink-600">Add a real award or press mention</div></div>
    </div>
  );
}

export function TrustGrid() {
  const t = [[Lock, 'Your data stays under your control'], [ListChecks, 'Permissions set by role'], [ScrollText, 'An audit trail of every change'], [GitBranch, 'Every AI answer traced to its source']] as const;
  return (
    <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr_1fr]">
      <div className="card row-span-2 p-8 sm:p-10"><h2 className="h2 !text-[36px] sm:!text-[44px]">Built to pass<br />your IT review.</h2><div className="my-5 h-[2px] w-9 bg-pink" /><p className="text-[15px] leading-relaxed text-ink/70">Your data stays under your control, with permissions set by role, an audit trail of every change, and every AI answer traced back to its source. <b className="text-ink">Finance owns the numbers; IT approves the platform.</b></p><Link href="/legal/trust" className="mt-5 inline-flex items-center gap-2 border-b border-pink pb-0.5 text-[14px] font-medium text-pink-600">Explore our Trust Center<ArrowRight size={14} /></Link>
        <div className="mt-8 flex items-center gap-6"><div className="grid h-24 w-24 place-items-center rounded-full border-2 border-dashed border-ink/30 text-center text-[11px] font-bold leading-tight">TLS<br />encrypted</div><div className="grid h-24 w-24 place-items-center rounded-full bg-ink/90 text-center text-[11px] font-bold leading-tight text-white"><Shield size={16} className="mx-auto" />Row-level<br />security</div></div></div>
      {t.map(([I, l]) => <div key={l} className="card flex min-h-[170px] flex-col justify-between p-6"><I className="text-pink" size={28} strokeWidth={1.4} /><div className="text-[15px] font-medium leading-snug">{l}</div></div>)}
    </div>
  );
}

export function IdeaForm() {
  const topics = ['AP automation', 'Month-end close', 'Cash forecasting', 'Financial reporting', 'Collections', 'Budgeting', 'Procurement', 'Something else'];
  const [step, setStep] = useState(0); const [pick, setPick] = useState<string[]>([]); const [email, setEmail] = useState(''); const [state, setState] = useState<'idle' | 'busy' | 'done' | 'err'>('idle'); const [err, setErr] = useState('');
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setState('busy');
    const { error } = await supabaseBrowser().from('bb_demo_requests').insert({ email, interest: pick.join(', '), kind: 'idea' });
    if (error) { setErr(error.message); setState('err'); } else setState('done');
  }
  return (
    <div className="card grid gap-8 p-7 sm:p-12 lg:grid-cols-2">
      <div><h2 className="h2 !text-[36px] sm:!text-[46px]">We take “wouldn’t it be nice if…” <span className="text-pink">very seriously.</span></h2><p className="lede mt-5">From the first conversation to the next workflow, here’s how an idea becomes a working solution on BridgeOS.</p>
        <div className="relative mt-8 flex justify-between"><div className="absolute left-4 right-4 top-4 h-px bg-line" />{STEPS.map(([n], k) => <button key={n} onClick={() => setStep(k)} className="relative z-10 text-center"><span className={`mx-auto grid h-8 w-8 place-items-center rounded-full border text-[12px] font-medium ${k === step ? 'border-pink bg-pink text-white' : 'border-line bg-white text-ink/50'}`}>{k + 1}</span><span className="mt-2 block text-[11px]">{n}</span></button>)}</div>
        <div className="mt-6 rounded-2xl border border-line p-5 text-[14px] text-ink/70">{STEPS[step][1]}</div></div>
      <form onSubmit={submit} className="rounded-3xl border border-line p-6">
        {state === 'done' ? <div className="py-16 text-center"><CheckDot className="!h-10 !w-10" /><p className="mt-4 text-[18px] font-medium">Thanks, we’ll be in touch.</p><p className="text-[13px] text-ink/60">A finance expert will reach out within one business day.</p></div> : <>
          <div className="mb-3 text-[14px] font-medium">What would you like to automate first?</div>
          <div className="flex flex-wrap gap-2">{topics.map(t => <button type="button" key={t} onClick={() => setPick(pick.includes(t) ? pick.filter(x => x !== t) : [...pick, t])} className={`chip !px-3 !py-1.5 !text-[13px] ${pick.includes(t) ? 'chip-on' : ''}`}>{t}</button>)}</div>
          <label className="label mt-6" htmlFor="we">Work email</label><input id="we" required type="email" className="input" placeholder="you@company.com" value={email} onChange={e => setEmail(e.target.value)} />
          <button disabled={state === 'busy'} className="btn-pink mt-5 w-full disabled:opacity-60">{state === 'busy' ? 'Sending…' : 'Talk to a Finance AI expert'}<ArrowRight size={15} /></button>
          {state === 'err' && <p className="mt-3 text-[12px] text-red-600">Couldn’t send: {err}</p>}
          <p className="mt-4 text-center text-[12px] text-ink/45">Live in 2–4 weeks</p></>}
      </form>
    </div>
  );
}
