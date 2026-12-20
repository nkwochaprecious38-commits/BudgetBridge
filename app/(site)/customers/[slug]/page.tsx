import { notFound } from 'next/navigation';
import { STORIES } from '@/lib/content';
import { CtaBand } from '@/components/site/ui';
import { Quote, StatsRow } from '@/components/site/blocks';
export const generateStaticParams = () => STORIES.map(s => ({ slug: s.slug }));
export default function Story({ params }: { params: { slug: string } }) {
  const s = STORIES.find(x => x.slug === params.slug); if (!s) notFound();
  return (<>
    <section className="hero-bg -mt-[76px] pt-[76px] text-white"><div className="wrap py-20 sm:py-28"><div className="mb-4 text-[13px] text-white/60">{s.co} · {s.industry} · {s.region}</div><h1 className="h1 max-w-4xl !font-light">{s.title}</h1></div></section>
    <section className="py-20"><div className="wrap max-w-4xl"><StatsRow items={[[s.big, 'headline result'], [s.size, 'employees'], [s.industry, 'industry'], [s.region, 'region']]} />
      <div className="prose-lg mt-12 space-y-5 text-[17px] leading-relaxed text-ink/75"><h2 className="h2 !text-[32px]">The challenge</h2><p>{s.before}. {s.body}</p><h2 className="h2 !text-[32px]">The result</h2><p>{s.after}. The team now works from one governed set of numbers, with every figure traceable to its source.</p></div></div></section>
    <Quote q={`${s.after}. We wouldn’t go back.`} by={`Finance team, ${s.co} (illustrative sample story)`} /><CtaBand />
  </>);
}
