'use client';
import { useEffect, useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { Title, Panel, Spinner, Empty, Notice, BudgetPicker, useBudgets, useBudgetData } from '@/components/app/kit';
import { MONTHS, money, parseCsv } from '@/lib/calc';
import { z } from 'zod';

const Act = z.object({ category: z.string().trim().min(1, 'Category is required').max(80), department: z.string().trim().min(1).max(80), month: z.coerce.number().int().min(1).max(12), amount: z.coerce.number().finite() });
export default function Actuals() {
  const { budgets, loading } = useBudgets(); const [sel, setSel] = useState<string | null>(null); const { actuals, reload, loading: l2 } = useBudgetData(sel);
  const [f, setF] = useState({ category: '', department: 'General', month: 1, amount: '' }); const [msg, setMsg] = useState<{ k: 'error' | 'ok'; t: string } | null>(null); const [busy, setBusy] = useState(false); const file = useRef<HTMLInputElement>(null);
  useEffect(() => { if (!sel && budgets.length) setSel(budgets[0].id); }, [budgets, sel]);
  if (loading) return <Spinner />; if (!budgets.length) return <><Title t="Actuals & import" /><Empty t="Create a budget first, then record or import actuals against it." /></>;
  async function add(e: React.FormEvent) {
    e.preventDefault(); const p = Act.safeParse(f); if (!p.success) return setMsg({ k: 'error', t: p.error.issues[0].message });
    const sb = supabaseBrowser(); const { data: { user } } = await sb.auth.getUser();
    const { error } = await sb.from('bb_actuals').insert({ ...p.data, budget_id: sel, user_id: user!.id, source: 'manual' }); if (error) setMsg({ k: 'error', t: error.message }); else { setMsg({ k: 'ok', t: 'Actual recorded.' }); setF({ ...f, amount: '' }); reload(); }
  }
  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const fl = e.target.files?.[0]; if (!fl) return; setBusy(true); setMsg(null);
    try {
      if (fl.size > 5 * 1024 * 1024) throw new Error('File is larger than 5 MB.');
      if (!/\.csv$/i.test(fl.name)) throw new Error('Please upload a .csv file (export Excel sheets as CSV).');
      const rows = parseCsv(await fl.text()); if (rows.length < 2) throw new Error('The file has no data rows.');
      const head = rows[0].map(h => h.trim().toLowerCase()); const ix = (k: string) => head.indexOf(k);
      if (ix('category') < 0 || ix('month') < 0 || ix('amount') < 0) throw new Error('Header must include: category, month, amount (department is optional).');
      const sb = supabaseBrowser(); const { data: { user } } = await sb.auth.getUser();
      const bad: string[] = []; const ok: any[] = [];
      rows.slice(1).forEach((r, i) => {
        const mo = r[ix('month')]; const monthNum = /^\d+$/.test(mo?.trim()) ? +mo : MONTHS.findIndex(m => m.toLowerCase() === mo?.trim().slice(0, 3).toLowerCase()) + 1;
        const p = Act.safeParse({ category: r[ix('category')], department: ix('department') >= 0 && r[ix('department')]?.trim() ? r[ix('department')] : 'General', month: monthNum, amount: (r[ix('amount')] || '').replace(/[$,\s]/g, '') });
        if (p.success) ok.push({ ...p.data, budget_id: sel, user_id: user!.id, source: 'csv' }); else bad.push(`row ${i + 2}`);
      });
      if (!ok.length) throw new Error(`No valid rows. Problem rows: ${bad.slice(0, 5).join(', ')}`);
      const path = `${user!.id}/${Date.now()}-${fl.name.replace(/[^\w.-]/g, '_')}`;
      const up = await sb.storage.from('bb-uploads').upload(path, fl); if (up.error) throw new Error(`Storage: ${up.error.message}`);
      const ins = await sb.from('bb_actuals').insert(ok); if (ins.error) throw new Error(ins.error.message);
      await sb.from('bb_uploads').insert({ user_id: user!.id, file_name: fl.name, storage_path: path, rows_imported: ok.length });
      setMsg({ k: 'ok', t: `Imported ${ok.length} row(s).${bad.length ? ` Skipped ${bad.length} invalid row(s): ${bad.slice(0, 5).join(', ')}.` : ''}` }); reload();
    } catch (er: any) { setMsg({ k: 'error', t: er.message }); }
    setBusy(false); if (file.current) file.current.value = '';
  }
  async function del(id: string) { const { error } = await supabaseBrowser().from('bb_actuals').delete().eq('id', id); if (error) setMsg({ k: 'error', t: error.message }); else reload(); }
  return (<>
    <Title t="Actuals & import" sub="Record actuals manually or import a CSV (columns: category, department, month, amount)."><BudgetPicker budgets={budgets} value={sel} onChange={setSel} /></Title>
    <div className="mb-6 grid gap-6 lg:grid-cols-2">
      <Panel><h2 className="mb-4 text-[16px] font-medium">Add an actual</h2><form onSubmit={add} className="grid grid-cols-2 gap-4"><div className="col-span-2"><label className="label" htmlFor="ac">Category</label><input id="ac" className="input" value={f.category} onChange={e => setF({ ...f, category: e.target.value })} /></div><div><label className="label" htmlFor="ad">Department</label><input id="ad" className="input" value={f.department} onChange={e => setF({ ...f, department: e.target.value })} /></div><div><label className="label" htmlFor="am">Month</label><select id="am" className="input" value={f.month} onChange={e => setF({ ...f, month: +e.target.value })}>{MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</select></div><div className="col-span-2"><label className="label" htmlFor="aa">Amount</label><input id="aa" type="number" step="0.01" className="input" value={f.amount} onChange={e => setF({ ...f, amount: e.target.value })} /></div><button className="btn-pink col-span-2">Record actual</button></form></Panel>
      <Panel><h2 className="mb-4 text-[16px] font-medium">Import CSV</h2><label className="grid cursor-pointer place-items-center rounded-2xl border-2 border-dashed border-line p-10 text-center transition hover:border-pink"><Upload className="text-pink" /><span className="mt-3 text-[14px] font-medium">{busy ? 'Importing…' : 'Choose a CSV file'}</span><span className="text-[12px] text-ink/50">Max 5 MB. Stored privately in Supabase Storage.</span><input ref={file} type="file" accept=".csv,text/csv" className="sr-only" onChange={upload} disabled={busy} /></label></Panel>
    </div>
    {msg && <div className="mb-6"><Notice kind={msg.k}>{msg.t}</Notice></div>}
    {l2 ? <Spinner /> : <Panel className="overflow-x-auto"><table className="w-full min-w-[560px] text-left text-[14px]"><thead className="text-[12px] text-ink/50"><tr><th className="pb-3">Category</th><th>Department</th><th>Month</th><th>Source</th><th className="text-right">Amount</th><th /></tr></thead><tbody className="divide-y divide-line">{actuals.map(a => <tr key={a.id}><td className="py-2.5 font-medium">{a.category}</td><td>{a.department}</td><td>{MONTHS[a.month - 1]}</td><td className="text-[12px] text-ink/50">{a.source}</td><td className="text-right">{money(Number(a.amount))}</td><td className="text-right"><button aria-label="Delete" onClick={() => del(a.id)} className="text-[12px] text-ink/30 hover:text-red-600">Delete</button></td></tr>)}</tbody></table>{!actuals.length && <p className="py-8 text-center text-ink/50">No actuals yet.</p>}</Panel>}
  </>);
}
