import { PageHero, CtaBand } from '@/components/site/ui';
import { FeatureGrid } from '@/components/site/blocks';
import { PhoneCard } from '@/components/site/mocks';
export const metadata = { title: 'Mobile app' };
export default function Mobile() {
  return (<>
    <PageHero title="Your numbers, in your pocket." text="Approve, review and ask questions from anywhere. The BudgetBridge web app is fully responsive and installs to your home screen." />
    <section className="pb-16"><div className="wrap grid items-center gap-12 lg:grid-cols-2"><div className="flex justify-center"><PhoneCard /></div><FeatureGrid cols={2} items={[['Approvals on the go', 'Sign off budgets, spend and close tasks.'], ['Alerts that matter', 'Overruns and covenant headroom pushed to you.'], ['Ask in plain language', 'Use the AI assistant from your phone.'], ['Secure by default', 'The same role permissions as the desktop.']]} /></div></section>
    <CtaBand />
  </>);
}
