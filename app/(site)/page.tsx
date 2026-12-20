import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PhoneCard, Consolidation } from '@/components/site/mocks';
import { SectionTitle } from '@/components/site/ui';
import { LogoWall, ProblemTabs, StoryCarousel, IndustryStrip, FoundationTabs, SolutionTabs, Reviews, TrustGrid, IdeaForm } from '@/components/site/home';

export default function Home() {
  return (<>
    {/* 1 HERO */}
    <section className="hero-bg relative overflow-hidden pt-[76px] text-white">
      <div className="wrap grid items-center gap-12 pb-24 pt-16 lg:grid-cols-[1.35fr_1fr] lg:pb-28 lg:pt-24">
        <div>
          <Link href="/signup" className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[12px] text-white/75"><b className="font-medium text-pink">30-day opt-out.</b> We’re certain you’ll love it. <ArrowRight size={12} className="text-pink" /></Link>
          <h1 className="text-[44px] font-light leading-[1.05] tracking-[-0.035em] sm:text-[62px] lg:text-[68px]">Finally, a Finance Platform Built Around Your Team.</h1>
          <p className="mt-6 max-w-xl text-[17px] leading-[1.7] text-white/65 sm:text-[18px]">Ready-made solutions, tailored apps and AI agents, built by our finance experts on BridgeOS: one governed foundation for your numbers.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/request-demo" className="btn-pink">Request demo</Link><Link href="/signup" className="btn-ghost-d">See it in action</Link></div>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2 text-[13px] text-white/45"><span className="mt-8">Built on</span><b className="mt-8 text-white/85">Supabase</b><b className="mt-8 text-white/85">Google Gemini</b><b className="mt-8 text-white/85">Stripe</b></div>
        </div>
        <div className="flex justify-center lg:justify-end"><PhoneCard /></div>
      </div>
      <div className="wrap pb-10 text-center text-[13px] text-white/55">Made for <b className="text-white/80">finance teams</b> <span className="mx-3 text-pink">•</span> <b className="text-white/80">Excel-friendly</b> CSV import <span className="mx-3 text-pink">•</span> <b className="text-white/80">2–4 weeks</b> to go live</div>
    </section>

    {/* 2 LOGOS + QUOTES */}
    <LogoWall />

    {/* 3 PROBLEM TABS */}
    <section className="py-20 sm:py-28"><div className="wrap">
      <SectionTitle a="Start with the problem" b="costing you the most time and money." className="mb-12" />
      <ProblemTabs />
    </div></section>

    {/* 4 RESULTS */}
    <section className="pb-16"><div className="wrap">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-16"><SectionTitle a="Measurable results," b="from finance teams like yours." /><Link href="/customers" className="flex items-center gap-2 text-[14px] font-medium text-pink-600">See all customer stories<ArrowRight size={15} /></Link></div>
      <StoryCarousel />
    </div></section>
    <section className="pb-24"><div className="wrap grid gap-8 border-t border-line pt-14 lg:grid-cols-[300px_1fr]">
      <div><h2 className="h2 !text-[34px]">See what’s possible<br /><span className="text-violet">for your industry.</span></h2><p className="mt-4 text-[14px] text-ink/60">Ready-made models and reports for how your industry actually runs.</p></div>
      <IndustryStrip />
    </div></section>

    {/* 5 OPERATING SYSTEM + FOUNDATION (dark) */}
    <section className="dark-bg py-20 text-white sm:py-28"><div className="wrap">
      <h2 className="h2 max-w-xl !font-light">Meet the operating system<br /><span className="text-pink">for modern-day finance</span></h2>
      <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-white/60">BridgeOS is the governed foundation behind everything BudgetBridge builds. Finally, your ERP, CRM, HRIS, banks and spreadsheets are connected, your numbers reconciled and your metrics defined once, so every report, model and AI answer starts from the same figures.</p>
      <Link href="/platform/bridgeos" className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-pink">Explore BridgeOS<ArrowRight size={14} /></Link>
      <div className="mt-14"><Consolidation /></div>
      <div className="mt-24"><h2 className="h2 !font-light">One foundation to unify the business</h2><p className="mt-4 max-w-xl text-[16px] text-white/60">BridgeOS connects financial decisions with the operational workflows that drive them.</p><FoundationTabs /></div>
    </div></section>

    {/* 6 READY-MADE / MADE-TO-MEASURE */}
    <section className="py-20 sm:py-28"><div className="wrap">
      <SectionTitle a="Ready-made where it fits." b="Made-to-measure where it doesn’t." className="mb-10" />
      <SolutionTabs />
    </div></section>

    {/* 7 REVIEWS */}
    <section className="bg-mist py-20 sm:py-24"><div className="wrap">
      <h2 className="h2 mb-10">What finance teams and analysts say about BudgetBridge</h2>
      <Reviews />
    </div></section>

    {/* 8 IT REVIEW */}
    <section className="py-20 sm:py-24"><div className="wrap"><TrustGrid /></div></section>

    {/* 9 IDEA */}
    <section className="pb-24"><div className="wrap"><IdeaForm /></div></section>
  </>);
}
