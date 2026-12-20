import { notFound } from 'next/navigation';
import { BLOG } from '@/lib/content';
import { CtaBand } from '@/components/site/ui';
export const generateStaticParams = () => BLOG.map(b => ({ slug: b.slug }));
export default function Post({ params }: { params: { slug: string } }) {
  const b = BLOG.find(x => x.slug === params.slug); if (!b) notFound();
  const secs: [string, string][] = [['Why it matters', `${b.ex} Finance teams that get this right spend less time reconciling and more time advising the business.`], ['A practical approach', 'Start with one process, document the inputs and owners, and automate the repeatable steps. Measure time saved before expanding to the next workflow.'], ['Common pitfalls', 'Copying numbers between workbooks, unclear ownership and undocumented assumptions cause most errors. A governed data layer removes all three.'], ['Putting it into practice', 'Connect your sources, define metrics once and let reports refresh automatically. Then use the saved time on analysis.']];
  return (<><article className="wrap max-w-3xl py-20"><div className="text-[12px] font-semibold uppercase tracking-widest text-pink">{b.cat}</div><h1 className="h1 mt-3 !text-[38px] sm:!text-[52px]">{b.title}</h1><p className="mt-4 text-[13px] text-ink/45">{b.min} min read</p>
    <div className="mt-10 space-y-8 text-[17px] leading-[1.8] text-ink/75">{secs.map(([h, p]) => <section key={h}><h2 className="mb-3 text-[26px] font-medium tracking-tight text-ink">{h}</h2><p>{p}</p></section>)}</div></article><CtaBand /></>);
}
