import { DemoWizard } from '@/components/site/forms';
import { CheckDot } from '@/components/site/ui';
export const metadata = { title: 'Request a demo' };
export default function Demo() {
  return (
    <section className="bg-gradient-to-b from-mist to-white py-16 sm:py-24"><div className="wrap grid gap-12 lg:grid-cols-2">
      <div><h1 className="h1 !text-[40px] sm:!text-[52px]">Get a personalized demo</h1><h2 className="mt-10 text-[20px] font-medium">In your 30-minute demo, you’ll see how BudgetBridge:</h2>
        <ul className="mt-6 space-y-5">{['Consolidates all your data sources (ERP, GL, payroll, bank and more) into one connected operational layer.', 'Automates budgeting, planning, reporting and analysis, all while staying Excel-connected.', 'Leverages AI to surface insights, create deeper analysis, build reports and answer questions instantly.'].map(t => <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-ink/70"><CheckDot className="mt-1" />{t}</li>)}</ul></div>
      <div className="card p-7 sm:p-10"><DemoWizard /></div>
    </div></section>
  );
}
