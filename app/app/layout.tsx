import { redirect } from 'next/navigation';
import { supabaseServer } from '@/lib/supabase/server';
import Sidebar from '@/components/app/Sidebar';
export const dynamic = 'force-dynamic';
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/login');
  const { data: profile } = await sb.from('bb_profiles').select('*').eq('id', user.id).maybeSingle();
  const { count } = await sb.from('bb_notifications').select('id', { count: 'exact', head: true }).eq('read', false);
  return (
    <div className="min-h-screen bg-mist lg:flex">
      <Sidebar email={user.email ?? ''} name={profile?.full_name ?? ''} plan={profile?.plan ?? 'trial'} unread={count ?? 0} />
      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">{children}</main>
    </div>
  );
}
