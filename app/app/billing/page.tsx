'use client';
import { useEffect, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { Title, Panel, Notice, Spinner, useProfile } from '@/components/app/kit';
import { PLANS, payLink, limitsFor } from '@/lib/plans';
import { CheckDot } from '@/components/site/ui';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function Inner() {
  const { profile, reload } = useProfile(); const [subs, setSubs] = useState<any[]>([]); const sp = useSearchParams(); const [polls, setPolls] = useState(0);
  useEffect(() => { supabaseBrowser().from('bb_subscriptions').select('*').order('created_at', { ascending: false }).then(({ data }) => setSubs(data ?? [])); }, [profile?.plan]);
  // After returning from Stripe, re-check the verified plan a few times (the webhook may take a moment).
  useEffect(() => { if (sp.get('paid') && polls < 6) { const t = setTimeout(() => { reload(); setPolls(polls + 1); }, 3000); return () => clearTimeout(t); } }, [sp, polls, reload]);
  if (!profile) return <Spinner />;
  const lim = limitsFor(profile.plan);
  return (<><Title t="Billing" sub="Your subscription, usage and available plans." />
    {sp.get('paid') && profile.plan === 'trial' && <div className="mb-5"><Notice>Waiting for Stripe to confirm your payment… your plan updates automatically once it is verified.</Notice></div>}
    <div className="mb-8 grid gap-4 sm:grid-cols-3">
      <Panel><div className="text-[12px] text-ink/50">Current plan</div><div className="text-[26px] font-medium capitalize">{profile.plan}</div></Panel>
      <Panel><div className="text-[12px] text-ink/50">AI credits</div><div className="text-[26px] font-light">{profile.ai_credits_used} / {lim.aiCredits}</div><div className="mt-2 h-1.5 rounded bg-line"><div className="h-full rounded bg-pink" style={{ width: `${Math.min(100, (profile.ai_credits_used / lim.aiCredits) * 100)}%` }} /></div></Panel>
      <Panel><div className="text-[12px] text-ink/50">Limits</div><div className="mt-1 text-[14px]">{lim.users} users · {lim.integrations} integrations · {lim.budgets >= 9999 ? 'unlimited' : lim.budgets} budgets</div></Panel>
    </div>
    <div className="grid gap-5 lg:grid-cols-3">{PLANS.map(p => <Panel key={p.id} className={p.id === profile.plan ? '!border-pink' : ''}><div className="flex items-baseline justify-between"><h3 className="text-[20px] font-medium">{p.name}</h3><span className="text-[22px] font-light">${p.price}<span className="text-[12px] text-ink/50">/mo</span></span></div><ul className="my-5 space-y-2">{p.features.map(f => <li key={f} className="flex items-center gap-2.5 text-[13px]"><CheckDot />{f}</li>)}</ul>{p.id === profile.plan ? <div className="text-center text-[13px] font-medium text-pink-600">Current plan</div> : <a href={payLink(p.link, profile.id, profile.email)} className={p.popular ? 'btn-pink w-full' : 'btn-ghost w-full'}>{profile.plan === 'trial' ? 'Upgrade' : 'Switch'} to {p.name}</a>}</Panel>)}</div>
    <p className="mt-4 text-[12px] text-ink/45">Plans activate only after Stripe sends us a signed payment confirmation; returning from checkout alone does not change your plan.</p>
    <Panel className="mt-8"><h2 className="mb-3 text-[16px] font-medium">Payment history</h2>{!subs.length ? <p className="text-[14px] text-ink/50">No payments yet.</p> : <div className="divide-y divide-line">{subs.map(s => <div key={s.id} className="flex justify-between py-3 text-[14px]"><span className="capitalize">{s.plan} · {s.status}</span><span>${((s.amount_cents ?? 0) / 100).toFixed(2)} · {new Date(s.created_at).toLocaleDateString()}</span></div>)}</div>}</Panel></>);
}
export default function Billing() { return <Suspense><Inner /></Suspense>; }
