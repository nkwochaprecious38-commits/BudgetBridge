import { notFound } from 'next/navigation';
import { LEGAL } from '@/lib/content';
export const generateStaticParams = () => Object.keys(LEGAL).map(slug => ({ slug }));
export default function Legal({ params }: { params: { slug: string } }) {
  const l = LEGAL[params.slug]; if (!l) notFound();
  return (<article className="wrap max-w-3xl py-20"><h1 className="h1 !text-[40px]">{l[0]}</h1><p className="mt-2 text-[13px] text-ink/45">Last updated {new Date().getFullYear()}. Template text: have counsel review before launch.</p><p className="mt-8 text-[17px] leading-relaxed text-ink/75">{l[1]}</p><p className="mt-5 text-[16px] leading-relaxed text-ink/65">Questions about this document can be sent to our team through the contact page.</p></article>);
}
