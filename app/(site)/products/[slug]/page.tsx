import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PRODUCTS } from '@/lib/content';
import { PageHero, CtaBand, Faq } from '@/components/site/ui';
import { FeatureGrid, StatsRow, AltBlocks, Quote, Pillars } from '@/components/site/blocks';
export const generateStaticParams = () => PRODUCTS.map(p => ({ slug: p.slug }));
export const generateMetadata = ({ params }: { params: { slug: string } }) => ({ title: PRODUCTS.find(p => p.slug === params.slug)?.name });
export default function Product({ params }: { params: { slug: string } }) {
  const p = PRODUCTS.find(x => x.slug === params.slug); if (!p) notFound();
  return (<>
    <section className="hero-bg -mt-[76px] pt-[76px] text-white"><div className="wrap py-20 sm:py-28">
      <h1 className="h1 max-w-3xl !font-light">{p.h1}</h1><p className="mt-6 max-w-2xl text-[18px] text-white/65">{p.lede}</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link href="/request-demo" className="btn-pink">Request demo</Link><Link href="/signup" className="btn-ghost-d">Start free trial</Link></div>
      <div className="mt-14"><StatsRow dark items={p.stats} /></div>
    </div></section>
    <section className="py-20 sm:py-28"><div className="wrap"><h2 className="h2 max-w-3xl">{p.tagline}</h2><p className="lede mt-5 max-w-2xl">Automate the data grunt work. Keep the models you have spent years perfecting. Get the speed your business needs from the tools you already know.</p></div></section>
    <section className="pb-20"><div className="wrap"><h2 className="h2 mb-10">Seamless and scalable</h2><FeatureGrid items={p.features} /></div></section>
    <section className="pb-20"><div className="wrap"><h2 className="h2 mb-10">Why {p.name}?</h2><Pillars items={p.why} /></div></section>
    <Quote q={p.quote} />
    <section className="pb-24"><div className="wrap"><AltBlocks items={p.blocks} /></div></section>
    <section className="bg-mist py-20"><div className="wrap"><h2 className="h2 mb-8">Explore more products</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{PRODUCTS.filter(x => x.slug !== p.slug).map(x => <Link key={x.slug} href={`/products/${x.slug}`} className="card p-6 transition hover:border-pink/50"><div className="text-[17px] font-medium">{x.name}</div><div className="mt-1 text-[13px] text-ink/60">{x.lede}</div></Link>)}</div></div></section>
    <Faq items={p.faqs} />
    <CtaBand title={`Learn why finance teams choose ${p.name}`} />
  </>);
}
