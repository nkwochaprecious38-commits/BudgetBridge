import Link from 'next/link';
import { Title, Panel } from '@/components/app/kit';
const LIVE = [['CSV import', 'Upload actuals exported from any ledger or spreadsheet.', '/app/actuals', 'Available']];
const SOON = ['QuickBooks', 'Xero', 'NetSuite', 'Sage Intacct', 'Salesforce', 'Google Sheets'];
export default function Integrations() {
  return (<><Title t="Integrations" sub="Connect your data sources." />
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {LIVE.map(([n, d, h, s]) => <Panel key={n}><div className="text-[11px] font-semibold uppercase tracking-widest text-emerald-600">{s}</div><h3 className="mt-2 text-[18px] font-medium">{n}</h3><p className="mt-1 text-[13px] text-ink/60">{d}</p><Link href={h} className="btn-pink mt-5 !py-2 text-[13px]">Open importer</Link></Panel>)}
      {SOON.map(n => <Panel key={n}><div className="text-[11px] font-semibold uppercase tracking-widest text-ink/40">On request</div><h3 className="mt-2 text-[18px] font-medium">{n}</h3><p className="mt-1 text-[13px] text-ink/60">Live API connectors need your vendor credentials and are enabled per workspace. Use CSV import in the meantime.</p><Link href="/company/contact" className="btn-ghost mt-5 !py-2 text-[13px]">Request connector</Link></Panel>)}
    </div></>);
}
