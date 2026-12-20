import { PageHero, CtaBand, Faq } from '@/components/site/ui';
import { FeatureGrid, AltBlocks, Quote } from '@/components/site/blocks';
import Link from 'next/link';
export const metadata = { title: 'AI Suite' };
export default function AI() {
  return (<>
    <PageHero dark title="The complete generative AI suite for finance and beyond." text="Agents, insights and storyboards that work directly on your governed financial data."><Link href="/signup" className="btn-pink">Try the AI assistant</Link></PageHero>
    <section className="py-24"><div className="wrap"><h2 className="h2 mb-3">Meet your Agents</h2><p className="lede mb-10 max-w-3xl">BudgetBridge AI Agents are purpose-built financial experts for the Office of the CFO. They don’t just respond to questions. They actively analyze, model and generate real financial outputs, working directly on your data.</p>
      <FeatureGrid items={[['Strategy Agent', 'Insights that bring data-driven decisions.'], ['Reporting Agent', 'Automated reporting and insights on demand.'], ['Planning Agent', 'Model what’s next, without rebuilding models.']]} /></div></section>
    <section className="bg-mist py-24"><div className="wrap"><AltBlocks items={[['Insights', 'AI-powered, tailored summaries and analyses made for you by a system that knows you. Configure exactly what you want to track and receive it on your schedule.'], ['Storyboards', 'Turn your data into a compelling narrative with our AI storytelling assistant. In two clicks, spot trends, gain insights and communicate with confidence. Financial storytelling has never been easier.']]} /></div></section>
    <Quote q="Storyboards save so much time. No more endless copying and pasting of graphs and notes every month." />
    <Faq items={[['Which model powers the AI?', 'Google Gemini, called server-side so your keys and data never reach the browser.'], ['Does AI see all my data?', 'Only the budget and actuals you own, scoped by role.'], ['Are numbers calculated by AI?', 'No. Totals and variances are computed deterministically; AI explains them.'], ['How are AI usage limits handled?', 'Each plan includes monthly AI credits tracked in your dashboard.']]} />
    <CtaBand />
  </>);
}
