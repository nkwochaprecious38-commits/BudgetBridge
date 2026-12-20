'use client';
import { useCallback, useEffect, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { Title, Panel, Spinner, Empty } from '@/components/app/kit';
export default function Notifications() {
  const [rows, setRows] = useState<any[] | null>(null);
  const load = useCallback(async () => { const { data } = await supabaseBrowser().from('bb_notifications').select('*').order('created_at', { ascending: false }); setRows(data ?? []); }, []);
  useEffect(() => { load(); }, [load]);
  async function readAll() { await supabaseBrowser().from('bb_notifications').update({ read: true }).eq('read', false); load(); }
  if (!rows) return <Spinner />;
  return (<><Title t="Notifications"><button onClick={readAll} className="btn-ghost !py-2 text-[13px]">Mark all read</button></Title>
    {!rows.length ? <Empty t="You’re all caught up." /> : <Panel className="divide-y divide-line !p-0">{rows.map(n => <div key={n.id} className="flex gap-3 p-5"><span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.read ? 'bg-line' : 'bg-pink'}`} /><div><div className="text-[14px] font-medium">{n.title}</div><div className="text-[13px] text-ink/60">{n.body}</div><div className="mt-1 text-[11px] text-ink/40">{new Date(n.created_at).toLocaleString()}</div></div></div>)}</Panel>}</>);
}
