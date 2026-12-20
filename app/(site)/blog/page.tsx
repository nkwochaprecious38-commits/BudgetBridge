import Link from 'next/link';
import { PageHero } from '@/components/site/ui';
import { BLOG } from '@/lib/content';
export const metadata = { title: 'Blog' };
export default function Blog() {
  return (<><PageHero title="The BudgetBridge Blog" text="Practical guides for FP&A professionals and finance leaders." />
    <section className="pb-24"><div className="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-3">{BLOG.map(b => <Link key={b.slug} href={`/blog/${b.slug}`} className="card group overflow-hidden transition hover:-translate-y-1"><div className="h-40 bg-gradient-to-br from-pink-100 via-violet-soft to-white p-5"><span className="rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium text-pink-600">{b.cat}</span></div><div className="p-6"><h3 className="text-[18px] font-medium leading-snug">{b.title}</h3><p className="mt-2 text-[13px] text-ink/60">{b.ex}</p><p className="mt-4 text-[12px] text-ink/40">{b.min} min read</p></div></Link>)}</div></section></>);
}
