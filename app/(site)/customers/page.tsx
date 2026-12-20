import Link from 'next/link';
import { PageHero } from '@/components/site/ui';
import { STORIES } from '@/lib/content';
import { ArrowRight } from 'lucide-react';
export const metadata = { title: 'Customer Stories' };
export default function Customers() {
  return (<><PageHero title="Customer Stories" text="See how finance teams at leading companies use BudgetBridge to streamline planning, close faster and make better decisions." />
    <section className="pb-24"><div className="wrap"><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{STORIES.map(s => <Link key={s.slug} href={`/customers/${s.slug}`} className="card group overflow-hidden transition hover:-translate-y-1"><div className="hero-bg p-7 text-white"><div className="text-[11px] text-white/60">✦ {s.tag}</div><div className="mt-2 text-[28px] font-light leading-tight tracking-tight">{s.big}</div></div><div className="p-6"><h3 className="text-[16px] font-medium leading-snug">{s.title}</h3><p className="mt-2 text-[13px] text-ink/60">{s.body}</p><div className="mt-4 flex items-center justify-between text-[12px] text-ink/45"><span>{s.industry} · {s.region}</span><ArrowRight size={14} className="text-pink transition group-hover:translate-x-1" /></div></div></Link>)}</div></div></section></>);
}
