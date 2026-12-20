import Link from 'next/link';
import { Check, ArrowRight, Plus } from 'lucide-react';

export const CheckDot = ({ className = '' }: { className?: string }) => (
  <span className={`inline-grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-pink text-white ${className}`}><Check size={11} strokeWidth={3.5} /></span>
);
export function Faq({ items, title = 'FAQ' }: { items: [string, string][]; title?: string }) {
  return (
    <section className="py-20 sm:py-24"><div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]">
      <h2 className="h2">{title}</h2>
      <div className="divide-y divide-line border-y border-line">
        {items.map(([q, a]) => (
          <details key={q} className="group py-5">
            <summary className="flex cursor-pointer items-center justify-between gap-6 text-[17px] font-medium">{q}<Plus size={20} className="shrink-0 text-pink transition group-open:rotate-45" /></summary>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink/65">{a}</p>
          </details>
        ))}
      </div>
    </div></section>
  );
}
export function CtaBand({ title = 'See BudgetBridge in action', text = 'Get a tailored walkthrough built around your team’s plans and workflows.', cta = 'Request demo', href = '/request-demo' }: { title?: string; text?: string; cta?: string; href?: string }) {
  return (
    <section className="py-6 sm:py-10"><div className="wrap">
      <div className="hero-bg relative overflow-hidden rounded-[32px] px-8 py-16 text-center text-white sm:py-20">
        <h2 className="h2 mx-auto max-w-3xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-[17px] text-white/70">{text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href={href} className="btn-pink">{cta}<ArrowRight size={16} /></Link><Link href="/signup" className="btn-ghost-d">Start free trial</Link></div>
      </div>
    </div></section>
  );
}
export function PageHero({ eyebrow, title, accent, text, children, dark }: { eyebrow?: string; title: string; accent?: string; text?: string; children?: React.ReactNode; dark?: boolean }) {
  return (
    <section className={`${dark ? 'hero-bg -mt-[76px] pt-[76px] text-white' : 'bg-gradient-to-b from-mist to-white'}`}>
      <div className="wrap py-20 text-center sm:py-28">
        {eyebrow && <div className="mb-5 inline-block rounded-full border border-pink/30 bg-pink-50 px-4 py-1.5 text-[12px] font-medium text-pink-600">{eyebrow}</div>}
        <h1 className="h1 mx-auto max-w-4xl">{title}{accent && <><br /><span className={dark ? 'text-pink' : 'text-pink'}>{accent}</span></>}</h1>
        {text && <p className={`lede mx-auto mt-6 max-w-2xl ${dark ? '!text-white/70' : ''}`}>{text}</p>}
        {children && <div className="mt-9 flex flex-wrap items-center justify-center gap-3">{children}</div>}
      </div>
    </section>
  );
}
export const SectionTitle = ({ a, b, className = '' }: { a: string; b?: string; className?: string }) => (
  <h2 className={`h2 ${className}`}>{a}{b && <><br /><span className="text-violet">{b}</span></>}</h2>
);
