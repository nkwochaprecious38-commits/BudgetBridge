'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { NAV } from '@/lib/content';

type Col = { title: string; items: string[][] };
function Mega({ cols, wide }: { cols: Col[]; wide?: boolean }) {
  return (
    <div className="absolute left-1/2 top-full z-50 hidden -translate-x-1/2 pt-1 group-hover:block group-focus-within:block">
      <div className={`grid gap-8 rounded-3xl border border-line bg-white p-6 shadow-card ${wide ? 'w-[760px]' : cols.length > 1 ? 'w-[640px]' : 'w-[300px]'}`} style={{ gridTemplateColumns: `repeat(${cols.length}, 1fr)` }}>
        {cols.map(c => (
          <div key={c.title}>
            <div className="mb-3 text-[11px] font-semibold uppercase tracking-[.12em] text-pink">{c.title}</div>
            <ul className="space-y-1">
              {c.items.map(([t, h, d]) => (
                <li key={h}><Link href={h} className="block rounded-xl px-3 py-2 transition hover:bg-pink-50">
                  <span className="block text-[14px] font-medium text-ink">{t}</span>
                  {d && <span className="block text-[12px] text-ink/55">{d}</span>}
                </Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
function Drop({ label, dark, children }: { label: string; dark: boolean; children: React.ReactNode }) {
  return (
    <div className="group relative">
      <button className={`flex items-center gap-1 py-6 text-[15px] ${dark ? 'text-white/90' : 'text-ink'} hover:text-pink`}>{label}<ChevronDown size={14} className="opacity-60" /></button>
      {children}
    </div>
  );
}

export default function Header() {
  const path = usePathname();
  const dark = path === '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [acc, setAcc] = useState<string | null>(null);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 10); f(); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f); }, []);
  const d = dark && !scrolled;
  const link = `text-[15px] ${d ? 'text-white/90' : 'text-ink'} hover:text-pink`;
  return (
    <header className={`sticky top-0 z-50 backdrop-blur-xl transition-colors ${d ? 'bg-ink/70' : 'border-b border-line/70 bg-white/90'} ${dark ? '-mb-[76px]' : ''}`} style={{ height: 76 }}>
      <div className="wrap flex h-full items-center justify-between">
        <Link href="/" aria-label="BudgetBridge home" className="shrink-0">
          <Image src={d ? '/logo-dark-v2.png' : '/logo-v2.png'} alt="BudgetBridge" width={160} height={35} priority className="h-[35px] w-auto" />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          <Drop label="Solutions" dark={d}><Mega cols={NAV.solutions.cols} /></Drop>
          <Drop label="Product" dark={d}><Mega cols={NAV.product.cols} /></Drop>
          <Link href="/pricing" className={link}>Pricing</Link>
          <Drop label="Resources" dark={d}><Mega cols={[{ title: 'Learn', items: NAV.resources }]} /></Drop>
          <Link href="/customers" className={link}>Customer Stories</Link>
          <Drop label="About" dark={d}><Mega cols={[{ title: 'Company', items: NAV.about }]} /></Drop>
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <Link href="/resources/excel-templates" aria-label="Search" className={d ? 'text-white/80' : 'text-ink/70'}><Search size={18} /></Link>
          <Link href="/login" className={link}>Login</Link>
          <Link href="/signup" className="btn-pink !px-5 !py-2.5">Start free trial</Link>
        </div>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className={`lg:hidden ${d ? 'text-white' : 'text-ink'}`}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-[76px] max-h-[calc(100vh-76px)] overflow-y-auto border-t border-line bg-white px-5 pb-8 pt-3 shadow-card lg:hidden">
          {([['Solutions', NAV.solutions.cols], ['Product', NAV.product.cols], ['Resources', [{ title: 'Learn', items: NAV.resources }]], ['About', [{ title: 'Company', items: NAV.about }]]] as [string, Col[]][]).map(([l, cols]) => (
            <div key={l} className="border-b border-line">
              <button className="flex w-full items-center justify-between py-4 text-[16px] font-medium" onClick={() => setAcc(acc === l ? null : l)}>{l}<ChevronDown size={16} className={acc === l ? 'rotate-180' : ''} /></button>
              {acc === l && <div className="pb-3 pl-2">{cols.map(c => <div key={c.title} className="mb-3"><div className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-pink">{c.title}</div>{c.items.map(i => <Link key={i[1]} href={i[1]} className="block py-1.5 text-[14px] text-ink/80">{i[0]}</Link>)}</div>)}</div>}
            </div>
          ))}
          {[['Pricing', '/pricing'], ['Customer Stories', '/customers']].map(([t, h]) => <Link key={h} href={h} className="block border-b border-line py-4 text-[16px] font-medium">{t}</Link>)}
          <div className="mt-6 flex gap-3"><Link href="/login" className="btn-ghost flex-1">Login</Link><Link href="/signup" className="btn-pink flex-1">Start free trial</Link></div>
        </div>
      )}
    </header>
  );
}
