'use client';
import { useEffect, useRef, useState } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { Title, Panel, Notice, useProfile } from '@/components/app/kit';

type Msg = { role: 'user' | 'assistant'; text: string; highlights?: string[]; actions?: string[] };
const IDEAS = ['Which categories are furthest over budget?', 'Summarise our year-to-date performance.', 'What should we watch in the full-year forecast?'];
export default function AI() {
  const [msgs, setMsgs] = useState<Msg[]>([]); const [q, setQ] = useState(''); const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const end = useRef<HTMLDivElement>(null); const { profile, limits, reload } = useProfile();
  useEffect(() => { (async () => { const { data } = await supabaseBrowser().from('bb_ai_messages').select('*').order('created_at').limit(40); setMsgs((data ?? []).map(m => { if (m.role === 'user') return { role: 'user', text: m.content }; try { const o = JSON.parse(m.content); return { role: 'assistant', text: o.answer, highlights: o.highlights, actions: o.suggested_actions }; } catch { return { role: 'assistant', text: m.content }; } })); })(); }, []);
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, busy]);
  async function ask(text: string) {
    if (!text.trim() || busy) return; setErr(''); setBusy(true); setMsgs(m => [...m, { role: 'user', text }]); setQ('');
    const r = await fetch('/api/ai/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ message: text }) }); const j = await r.json().catch(() => ({}));
    if (!r.ok) setErr(j.error || 'Something went wrong.'); else { setMsgs(m => [...m, { role: 'assistant', text: j.answer, highlights: j.highlights, actions: j.suggested_actions }]); reload(); } setBusy(false);
  }
  return (<>
    <Title t="AI assistant" sub={`Answers are grounded in your own budget data. ${profile?.ai_credits_used ?? 0} of ${limits.aiCredits} credits used this period.`} />
    <Panel className="flex h-[calc(100vh-240px)] min-h-[420px] flex-col !p-0">
      <div className="flex-1 space-y-4 overflow-y-auto p-6">
        {!msgs.length && <div className="grid h-full place-items-center text-center"><div><Sparkles className="mx-auto text-pink" /><p className="mt-3 text-ink/60">Ask anything about your budget, variance or forecast.</p><div className="mt-5 flex flex-wrap justify-center gap-2">{IDEAS.map(i => <button key={i} onClick={() => ask(i)} className="chip !text-[13px]">{i}</button>)}</div></div></div>}
        {msgs.map((m, i) => <div key={i} className={m.role === 'user' ? 'flex justify-end' : ''}><div className={`max-w-[85%] rounded-2xl px-4 py-3 text-[14px] leading-relaxed ${m.role === 'user' ? 'bg-ink text-white' : 'bg-mist'}`}><p className="whitespace-pre-wrap">{m.text}</p>{!!m.highlights?.length && <ul className="mt-2 list-disc space-y-1 pl-5">{m.highlights.map(h => <li key={h}>{h}</li>)}</ul>}{!!m.actions?.length && <div className="mt-3 border-t border-line pt-2 text-[13px]"><b>Suggested actions</b><ul className="mt-1 list-disc pl-5">{m.actions.map(h => <li key={h}>{h}</li>)}</ul></div>}</div></div>)}
        {busy && <div className="text-[13px] text-ink/50">Thinking…</div>}<div ref={end} />
      </div>
      {err && <div className="px-6"><Notice kind="error">{err}</Notice></div>}
      <form onSubmit={e => { e.preventDefault(); ask(q); }} className="flex gap-3 border-t border-line p-4"><input aria-label="Ask a question" className="input" placeholder="Ask about your numbers…" value={q} onChange={e => setQ(e.target.value)} maxLength={1500} /><button disabled={busy} className="btn-pink !px-5 disabled:opacity-60" aria-label="Send"><Send size={16} /></button></form>
    </Panel>
  </>);
}
