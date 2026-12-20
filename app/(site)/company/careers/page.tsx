import Link from 'next/link';
import { PageHero } from '@/components/site/ui';
import { JOBS } from '@/lib/content';
export const metadata = { title: 'Careers' };
export default function Careers() {
  return (<><PageHero title="Build the future of finance with us" text="Remote-friendly, finance-obsessed and proud of what we ship." />
    <section className="pb-24"><div className="wrap max-w-3xl"><h2 className="h2 mb-8">Open roles</h2><div className="divide-y divide-line border-y border-line">{JOBS.map(([t, d, l]) => <Link key={t} href="/company/contact" className="flex items-center justify-between gap-4 py-5 transition hover:text-pink"><div><div className="text-[17px] font-medium">{t}</div><div className="text-[13px] text-ink/50">{d} · {l}</div></div><span className="text-[13px] text-pink">Apply →</span></Link>)}</div></div></section></>);
}
