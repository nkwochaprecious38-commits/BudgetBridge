import { PageHero, CtaBand, Faq } from '@/components/site/ui';
import { PlanCards, CompareTable, WhatFirst } from '@/components/site/pricing';
export const metadata = { title: 'Pricing' };
export default function Pricing() {
  return (<>
    <PageHero title="Choose your plan." accent="No surprises." text="Simple monthly pricing with complete cost transparency and no consultant fees, ever. Upgrade or change plan at any time." />
    <section className="-mt-6 pb-20"><div className="wrap"><PlanCards /><p className="mt-6 text-center text-[12px] text-ink/45">Secure checkout by Stripe. Plan access is activated only after Stripe confirms your payment.</p></div></section>
    <section className="pb-20"><div className="wrap"><div className="card p-6 sm:p-12">
      <h2 className="h2 mx-auto max-w-3xl text-center !text-[30px] sm:!text-[40px]">Same powerful platform.<br />What changes is how far it scales with you.</h2>
      <p className="mx-auto mt-4 max-w-xl text-center text-[14px] text-ink/60">See exactly where the plans differ below. Everything else is included no matter which one you choose.</p>
      <div className="mt-10"><CompareTable /></div>
    </div></div></section>
    <section className="pb-20"><div className="wrap"><h2 className="h2 mb-3">What would you build first?</h2><p className="lede mb-10 max-w-2xl">Pick a workflow and see the app your Forward-Deployed Financial Engineers build around it, on your own data.</p><WhatFirst /></div></section>
    <Faq title="Billing FAQ" items={[['Can I change plans?', 'Yes. Pick a different plan from your billing page at any time; access updates once Stripe confirms payment.'], ['Is there a free trial?', 'Every new account starts with a free trial workspace so you can explore before paying.'], ['What are AI credits?', 'Each AI assistant answer uses one credit. Credits reset monthly with your plan.'], ['Which payment methods work?', 'Cards and wallets supported by Stripe Checkout.']]} />
    <CtaBand title="Not sure which plan fits?" text="Talk to us about your team’s needs and we’ll point you to the right plan." cta="Contact us" href="/company/contact" />
  </>);
}
