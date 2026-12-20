import { PageHero, CtaBand } from '@/components/site/ui';
import { IntegrationsGrid } from '@/components/site/integrations';
export const metadata = { title: 'Integrations' };
export default function Integrations() {
  return (<>
    <PageHero title="Access all your data in one place" text="Connect BudgetBridge to the tools you already use and the ones we haven’t met yet. Plan, report and analyze with real-time, accurate data." />
    <section className="pb-24"><div className="wrap"><h2 className="h2 mb-8">Every system you use. One source of truth.</h2><IntegrationsGrid /></div></section>
    <CtaBand title="Don’t see your system?" text="CSV and Excel imports work everywhere, and we build custom connectors." />
  </>);
}
