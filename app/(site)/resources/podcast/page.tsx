import { PageHero, CtaBand } from '@/components/site/ui';
import Link from 'next/link';
export const metadata = { title: 'Podcast' };
export default function P() {
  return (<><PageHero title="Podcast" text="Conversations with CFOs and FP&A leaders about the future of finance." /><section className="pb-20"><div className="wrap grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{[1,2,3].map(n => <div key={n} className="card p-7"><div className="text-[11px] font-semibold uppercase tracking-widest text-pink">Episode {n}</div><h3 className="h3 mt-3">Finance in focus {n}</h3><p className="mt-2 text-[14px] text-ink/60">Coming soon. <Link className="text-pink" href="/company/contact">Get notified</Link></p></div>)}</div></section><CtaBand /></>);
}
