import { notFound } from 'next/navigation';
import Link from 'next/link';
import { INDUSTRIES } from '@/lib/content';
import { CtaBand, Faq, CheckDot } from '@/components/site/ui';
import { Pillars, Quote, AltBlocks, StatsRow } from '@/components/site/blocks';
export const generateStaticParams = () => INDUSTRIES.map(p => ({ slug: p.slug }));
export const generateMetadata = ({ params }: { params: { slug: string } }) => ({ title: INDUSTRIES.find(p => p.slug === params.slug)?.h1 });
export default function Industry({ params }: { params: { slug: string } }) {
  const i = INDUSTRIES.find(x => x.slug === params.slug); if (!i) notFound();
  return (<>
    <section className="hero-bg -mt-[76px] pt-[76px] text-white"><div className="wrap py-20 sm:py-28"><h1 className="h1 max-w-3xl !font-light">{i.h1}</h1><p className="mt-6 max-w-2xl text-[18px] text-white/65">{i.lede}</p><div className="mt-8 flex gap-3"><Link href="/request-demo" className="btn-pink">Request demo</Link><Link href="/pricing" className="btn-ghost-d">See pricing</Link></div></div></section>
    <section className="py-20 sm:py-24"><div className="wrap"><h2 className="h2 mb-10 max-w-3xl">{i.heroH2}, in real time</h2><Pillars items={i.trio} /></div></section>
    <section className="bg-mist"><div className="wrap py-16 text-center"><p className="mx-auto max-w-3xl text-[22px] font-light leading-snug sm:text-[30px]">{i.quote}</p></div></section>
    <section className="py-24"><div className="wrap"><AltBlocks items={i.blocks.map(([a, b, c]) => [`${a}: ${b}`, c] as [string, string])} /></div></section>
    <section className="pb-20"><div className="wrap"><h2 className="h2 mb-8">Stay on trend, financially</h2><StatsRow items={i.stats as [string, string][]} /></div></section>
    <Faq items={i.faqs} />
    <CtaBand title={`Join ${i.name.toLowerCase()} teams using BudgetBridge`} text="Manage margins, forecast demand and turn data into action without getting lost in spreadsheets." />
  </>);
}
