import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SOLUTIONS } from '@/lib/content';
import { CtaBand, Faq } from '@/components/site/ui';
import { AltBlocks, Quote } from '@/components/site/blocks';
import { Consolidation } from '@/components/site/mocks';
export const generateStaticParams = () => SOLUTIONS.map(p => ({ slug: p.slug }));
export const generateMetadata = ({ params }: { params: { slug: string } }) => ({ title: SOLUTIONS.find(p => p.slug === params.slug)?.h1 });
export default function Solution({ params }: { params: { slug: string } }) {
  const s = SOLUTIONS.find(x => x.slug === params.slug); if (!s) notFound();
  return (<>
    <section className="hero-bg -mt-[76px] pt-[76px] text-white"><div className="wrap py-20 sm:py-28"><h1 className="h1 max-w-3xl !font-light">{s.h1}</h1><p className="mt-6 max-w-2xl text-[18px] text-white/65">{s.lede}</p><div className="mt-8"><Link href="/signup" className="btn-pink">Take a self-guided tour</Link></div></div></section>
    <section className="dark-bg pb-24 pt-4 text-white"><div className="wrap"><h2 className="h2 mb-3 !font-light">Take a 2-minute self-guided tour</h2><p className="mb-10 text-white/60">Sources on the left, one governed answer on the right.</p><Consolidation /></div></section>
    <section className="py-24"><div className="wrap"><AltBlocks items={s.blocks} /></div></section>
    <Quote q={s.quote} />
    <section className="pb-20"><div className="wrap"><h2 className="h2 mb-8">Discover more use cases</h2><div className="grid gap-4 sm:grid-cols-3">{SOLUTIONS.filter(x => x.slug !== s.slug).map(x => <Link key={x.slug} href={`/solutions/${x.slug}`} className="card p-6 transition hover:border-pink/50"><div className="text-[17px] font-medium">{x.h1}</div><div className="mt-1 text-[13px] text-ink/60">{x.lede}</div></Link>)}</div></div></section>
    <Faq items={s.faqs} />
    <CtaBand title="Learn why finance teams choose BudgetBridge" />
  </>);
}
