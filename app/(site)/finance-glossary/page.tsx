import { PageHero } from '@/components/site/ui';
import { GLOSSARY } from '@/lib/content';
export const metadata = { title: 'Finance glossary' };
export default function G() {
  return (<><PageHero title="Finance Glossary" text="Plain-English definitions for the terms finance teams use every day." />
    <section className="pb-24"><div className="wrap max-w-3xl divide-y divide-line">{GLOSSARY.map(([t, d]) => <div key={t} className="py-6"><h3 className="text-[20px] font-medium">{t}</h3><p className="mt-1 text-[15px] text-ink/65">{d}</p></div>)}</div></section></>);
}
