import { PageHero, CtaBand } from '@/components/site/ui';
import { FeatureGrid } from '@/components/site/blocks';
export const metadata = { title: 'Affiliates' };
export default function Aff() {
  return (<><PageHero title="Partner with BudgetBridge" text="Accountants, consultants and fractional CFOs: bring your clients a better way to run finance." />
    <section className="pb-20"><div className="wrap"><FeatureGrid items={[['Recurring commission', 'Earn on every referred subscription.'], ['Co-selling support', 'Our team joins your client calls.'], ['Partner enablement', 'Training, playbooks and sample workspaces.']]} /></div></section><CtaBand title="Become a partner" text="Tell us about your practice." cta="Contact us" href="/company/contact" /></>);
}
