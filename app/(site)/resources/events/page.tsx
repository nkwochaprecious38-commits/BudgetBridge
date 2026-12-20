import { PageHero, CtaBand } from '@/components/site/ui';
import Link from 'next/link';
export const metadata = { title: 'Events' };
export default function P() {
  return (<><PageHero title="Events" text="Webinars and meetups for finance professionals." /><section className="pb-20"><div className="wrap grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{[1,2,3].map(n => <div key={n} className="card p-7"><div className="text-[11px] font-semibold uppercase tracking-widest text-pink">Event {n}</div><h3 className="h3 mt-3">Upcoming session {n}</h3><p className="mt-2 text-[14px] text-ink/60">Coming soon. <Link className="text-pink" href="/company/contact">Get notified</Link></p></div>)}</div></section><CtaBand /></>);
}
