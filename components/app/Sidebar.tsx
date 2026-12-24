'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { LayoutDashboard, Wallet, Upload, GitCompare, TrendingUp, Sparkles, Plug, Bell, Settings, CreditCard, LogOut, Menu, X } from 'lucide-react';
import { supabaseBrowser } from '@/lib/supabase/client';

const LINKS = [['/app', 'Dashboard', LayoutDashboard], ['/app/budgets', 'Budgets', Wallet], ['/app/actuals', 'Actuals & import', Upload], ['/app/variance', 'Variance', GitCompare], ['/app/forecast', 'Forecast', TrendingUp], ['/app/ai', 'AI assistant', Sparkles], ['/app/integrations', 'Integrations', Plug], ['/app/notifications', 'Notifications', Bell], ['/app/settings', 'Settings', Settings], ['/app/billing', 'Billing', CreditCard]] as const;
export default function Sidebar({ email, name, plan, unread }: { email: string; name: string; plan: string; unread: number }) {
  const path = usePathname(); const r = useRouter(); const [open, setOpen] = useState(false);
  async function out() { await supabaseBrowser().auth.signOut(); r.replace('/login'); r.refresh(); }
  const nav = (
    <div className="flex h-full flex-col bg-ink p-5 text-white">
      <Link href="/app"><Image src="/logo-dark-v2.png" alt="BudgetBridge" width={150} height={33} className="mb-8 h-[33px] w-auto" /></Link>
      <nav className="flex-1 space-y-1">{LINKS.map(([h, l, I]) => { const on = h === '/app' ? path === h : path.startsWith(h); return <Link key={h} href={h} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] transition ${on ? 'bg-pink text-white' : 'text-white/70 hover:bg-white/10'}`}><I size={16} />{l}{l === 'Notifications' && unread > 0 && <span className="ml-auto rounded-full bg-white px-1.5 text-[10px] font-semibold text-pink-600">{unread}</span>}</Link>; })}</nav>
      <div className="mt-6 rounded-2xl bg-white/10 p-4 text-[12px]"><div className="font-medium">{name || email}</div><div className="mt-0.5 text-white/50">{email}</div><div className="mt-2 inline-block rounded-full bg-white/15 px-2.5 py-0.5 capitalize">{plan} plan</div></div>
      <button onClick={out} className="mt-3 flex items-center gap-2 px-3 py-2 text-[13px] text-white/60 hover:text-white"><LogOut size={14} />Log out</button>
    </div>
  );
  return (<>
    <div className="flex items-center justify-between bg-ink px-5 py-3 lg:hidden"><Image src="/logo-dark-v2.png" alt="BudgetBridge" width={130} height={28} className="h-7 w-auto" /><button aria-label="Menu" onClick={() => setOpen(!open)} className="text-white">{open ? <X /> : <Menu />}</button></div>
    {open && <div className="fixed inset-0 top-[52px] z-40 lg:hidden">{nav}</div>}
    <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 lg:block">{nav}</aside>
  </>);
}
