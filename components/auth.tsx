'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, Suspense } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';

function Shell({ title, sub, children, foot }: { title: string; sub: string; children: React.ReactNode; foot: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-12 sm:px-16">
        <Link href="/"><Image src="/logo-v2.png" alt="BudgetBridge" width={170} height={37} className="mb-12 h-[37px] w-auto" /></Link>
        <h1 className="text-[32px] font-medium tracking-tight">{title}</h1><p className="mb-8 mt-2 text-[15px] text-ink/60">{sub}</p>
        <div className="max-w-md">{children}</div><div className="mt-8 max-w-md text-[14px] text-ink/60">{foot}</div>
      </div>
      <div className="hero-bg hidden items-center justify-center p-16 text-white lg:flex"><div className="max-w-md"><p className="text-[32px] font-light leading-tight tracking-tight">“Finally, a finance platform built around <span className="text-pink">our</span> team.”</p><p className="mt-5 text-[14px] text-white/60">Plan, close, forecast and ask AI, on one governed foundation.</p></div></div>
    </div>
  );
}
const Err = ({ m }: { m: string }) => m ? <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[13px] text-red-700">{m}</p> : null;

function LoginInner() {
  const r = useRouter(); const sp = useSearchParams();
  const [e, setE] = useState(''); const [p, setP] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  async function go(ev: React.FormEvent) {
    ev.preventDefault(); setBusy(true); setErr('');
    const { error } = await supabaseBrowser().auth.signInWithPassword({ email: e, password: p });
    if (error) { setErr(error.message); setBusy(false); return; }
    r.replace(sp.get('next') || '/app'); r.refresh();
  }
  return <Shell title="Welcome back" sub="Log in to your BudgetBridge workspace." foot={<>New here? <Link href="/signup" className="font-medium text-pink-600">Create an account</Link></>}>
    <form onSubmit={go} className="space-y-4"><div><label className="label" htmlFor="e">Work email</label><input id="e" required type="email" autoComplete="email" className="input" value={e} onChange={x => setE(x.target.value)} /></div>
      <div><div className="flex justify-between"><label className="label" htmlFor="p">Password</label><Link href="/forgot-password" className="text-[12px] text-pink-600">Forgot password?</Link></div><input id="p" required type="password" autoComplete="current-password" className="input" value={p} onChange={x => setP(x.target.value)} /></div>
      <Err m={err} /><button disabled={busy} className="btn-pink w-full disabled:opacity-60">{busy ? 'Signing in…' : 'Log in'}</button></form></Shell>;
}
export const LoginForm = () => <Suspense><LoginInner /></Suspense>;

export function SignupForm() {
  const r = useRouter(); const [f, setF] = useState({ full_name: '', company: '', email: '', password: '' }); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false); const [sent, setSent] = useState(false);
  async function go(ev: React.FormEvent) {
    ev.preventDefault(); setBusy(true); setErr('');
    if (f.password.length < 8) { setErr('Password must be at least 8 characters.'); setBusy(false); return; }
    const { data, error } = await supabaseBrowser().auth.signUp({ email: f.email, password: f.password, options: { data: { full_name: f.full_name, company: f.company }, emailRedirectTo: `${location.origin}/auth/callback?next=/app` } });
    if (error) { setErr(error.message); setBusy(false); return; }
    if (data.session) { r.replace('/app'); r.refresh(); } else setSent(true);
    setBusy(false);
  }
  if (sent) return <Shell title="Check your inbox" sub={`We sent a confirmation link to ${f.email}.`} foot={<Link href="/login" className="font-medium text-pink-600">Back to login</Link>}><p className="text-[14px] text-ink/60">Click the link to activate your account, then log in.</p></Shell>;
  return <Shell title="Start your free trial" sub="No credit card needed. 30-day opt-out on paid plans." foot={<>Already have an account? <Link href="/login" className="font-medium text-pink-600">Log in</Link></>}>
    <form onSubmit={go} className="space-y-4">{([['full_name', 'Full name', 'text'], ['company', 'Company', 'text'], ['email', 'Work email', 'email'], ['password', 'Password (8+ characters)', 'password']] as const).map(([k, l, t]) => <div key={k}><label className="label" htmlFor={k}>{l}</label><input id={k} required type={t} className="input" value={f[k]} onChange={x => setF({ ...f, [k]: x.target.value })} /></div>)}
      <Err m={err} /><button disabled={busy} className="btn-pink w-full disabled:opacity-60">{busy ? 'Creating account…' : 'Create account'}</button></form></Shell>;
}
export function ForgotForm() {
  const [e, setE] = useState(''); const [done, setDone] = useState(false); const [err, setErr] = useState('');
  async function go(ev: React.FormEvent) { ev.preventDefault(); setErr(''); const { error } = await supabaseBrowser().auth.resetPasswordForEmail(e, { redirectTo: `${location.origin}/auth/callback?next=/reset-password` }); if (error) setErr(error.message); else setDone(true); }
  return <Shell title="Reset your password" sub="We’ll email you a secure reset link." foot={<Link href="/login" className="font-medium text-pink-600">Back to login</Link>}>
    {done ? <p className="rounded-xl bg-emerald-50 px-4 py-3 text-[14px] text-emerald-800">If an account exists for {e}, a reset link is on its way.</p> : <form onSubmit={go} className="space-y-4"><div><label className="label" htmlFor="e">Email</label><input id="e" required type="email" className="input" value={e} onChange={x => setE(x.target.value)} /></div><Err m={err} /><button className="btn-pink w-full">Send reset link</button></form>}</Shell>;
}
export function ResetForm() {
  const r = useRouter(); const [p, setP] = useState(''); const [err, setErr] = useState('');
  async function go(ev: React.FormEvent) { ev.preventDefault(); if (p.length < 8) return setErr('Use at least 8 characters.'); const { error } = await supabaseBrowser().auth.updateUser({ password: p }); if (error) setErr(error.message); else { r.replace('/app'); r.refresh(); } }
  return <Shell title="Choose a new password" sub="Enter a new password for your account." foot={null}><form onSubmit={go} className="space-y-4"><div><label className="label" htmlFor="p">New password</label><input id="p" required type="password" className="input" value={p} onChange={x => setP(x.target.value)} /></div><Err m={err} /><button className="btn-pink w-full">Update password</button></form></Shell>;
}
