import { PageHero, Faq, CtaBand } from '@/components/site/ui';
import { LEADERS, COMPANY_FAQ } from '@/lib/content';
export const metadata = { title: 'Company' };
export default function Company() {
  return (<>
    <PageHero title="Where finance drives the business" text="We build the operating system for finance teams who want speed without giving up control." />
    <section className="pb-20"><div className="wrap"><h2 className="h2 mb-10">BudgetBridge Leadership</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{LEADERS.map(([n, r]) => <div key={n} className="card p-6"><div className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-pink-100 to-violet-soft text-[22px] font-semibold text-pink-600">{n.split(' ').map(x => x[0]).join('')}</div><h3 className="mt-4 text-[17px] font-medium">{n}</h3><p className="text-[13px] text-ink/55">{r}</p></div>)}</div></div></section>
    <section className="bg-mist py-20"><div className="wrap"><h2 className="h2 mb-8">Office locations</h2><div className="grid gap-5 sm:grid-cols-2">{[['New York', '16 Example Avenue, Suite 400', 'NY 10001'], ['London', '1 Sample Street', 'EC1A 1AA']].map(([c, a, z]) => <div key={c} className="card p-7"><h3 className="h3">{c}</h3><p className="mt-1 text-[14px] text-ink/60">{a}<br />{z}</p></div>)}</div></div></section>
    <Faq items={COMPANY_FAQ} title="FAQs" /><CtaBand />
  </>);
}
