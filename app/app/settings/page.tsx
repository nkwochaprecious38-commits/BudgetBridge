'use client';
import { useEffect, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';
import { Title, Panel, Notice, Spinner, useProfile } from '@/components/app/kit';
export default function Settings() {
  const { profile, reload } = useProfile(); const [f, setF] = useState({ full_name: '', company: '', role: '' }); const [pw, setPw] = useState(''); const [m, setM] = useState<{ k: 'ok' | 'error'; t: string } | null>(null);
  useEffect(() => { if (profile) setF({ full_name: profile.full_name ?? '', company: profile.company ?? '', role: profile.role ?? '' }); }, [profile]);
  if (!profile) return <Spinner />;
  async function save(e: React.FormEvent) { e.preventDefault(); const { error } = await supabaseBrowser().from('bb_profiles').update(f).eq('id', profile.id); setM(error ? { k: 'error', t: error.message } : { k: 'ok', t: 'Profile saved.' }); reload(); }
  async function changePw(e: React.FormEvent) { e.preventDefault(); if (pw.length < 8) return setM({ k: 'error', t: 'Use at least 8 characters.' }); const { error } = await supabaseBrowser().auth.updateUser({ password: pw }); setM(error ? { k: 'error', t: error.message } : { k: 'ok', t: 'Password updated.' }); setPw(''); }
  return (<><Title t="Settings" sub="Manage your profile and security." />{m && <div className="mb-5"><Notice kind={m.k}>{m.t}</Notice></div>}
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel><h2 className="mb-4 text-[16px] font-medium">Profile</h2><form onSubmit={save} className="space-y-4"><div><label className="label">Email</label><input disabled className="input bg-mist" value={profile.email} /></div>{(['full_name', 'company', 'role'] as const).map(k => <div key={k}><label className="label capitalize" htmlFor={k}>{k.replace('_', ' ')}</label><input id={k} className="input" value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} /></div>)}<button className="btn-pink">Save changes</button></form></Panel>
      <Panel><h2 className="mb-4 text-[16px] font-medium">Change password</h2><form onSubmit={changePw} className="space-y-4"><div><label className="label" htmlFor="np">New password</label><input id="np" type="password" className="input" value={pw} onChange={e => setPw(e.target.value)} /></div><button className="btn-ghost">Update password</button></form></Panel>
    </div></>);
}
