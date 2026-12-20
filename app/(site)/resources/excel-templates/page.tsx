import Link from 'next/link';
import { PageHero } from '@/components/site/ui';
import { TEMPLATES } from '@/lib/content';
import { FileSpreadsheet } from 'lucide-react';
export const metadata = { title: 'Excel templates' };
export default function T() {
  return (<><PageHero title="Free finance Excel templates" text="Battle-tested workbooks for planning, close and reporting." />
    <section className="pb-24"><div className="wrap grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{TEMPLATES.map(([t, c]) => <Link key={t} href="/signup" className="card p-6 transition hover:border-pink/50"><FileSpreadsheet className="text-pink" /><h3 className="mt-4 text-[16px] font-medium">{t}</h3><p className="text-[12px] text-ink/50">{c}</p><p className="mt-4 text-[13px] text-pink-600">Get template →</p></Link>)}</div></section></>);
}
