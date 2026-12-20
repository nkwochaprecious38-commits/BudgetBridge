import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { supabaseAdmin } from '@/lib/supabase/server';
import { PLAN_BY_AMOUNT } from '@/lib/plans';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** The ONLY place a paid plan is granted: a Stripe-signed event. A redirect back from Checkout grants nothing. */
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET; const key = process.env.STRIPE_SECRET_KEY;
  if (!secret || !key) return NextResponse.json({ error: 'Stripe webhook is not configured.' }, { status: 503 });
  const sig = req.headers.get('stripe-signature'); if (!sig) return NextResponse.json({ error: 'Missing signature' }, { status: 400 });
  const stripe = new Stripe(key); let event: Stripe.Event;
  try { event = stripe.webhooks.constructEvent(await req.text(), sig, secret); } catch { return NextResponse.json({ error: 'Invalid signature' }, { status: 400 }); }
  const admin = supabaseAdmin();

  if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
    const s = event.data.object as Stripe.Checkout.Session;
    if (s.payment_status !== 'paid') return NextResponse.json({ ok: true, ignored: 'unpaid' });
    const userId = s.client_reference_id; const plan = PLAN_BY_AMOUNT[s.amount_total ?? 0];
    if (!userId || !plan) return NextResponse.json({ ok: true, ignored: 'unmapped session' });
    const { data: u } = await admin.auth.admin.getUserById(userId); if (!u?.user) return NextResponse.json({ ok: true, ignored: 'unknown user' });
    await admin.from('bb_subscriptions').upsert({ user_id: userId, plan, status: 'active', stripe_session_id: s.id, stripe_customer_id: typeof s.customer === 'string' ? s.customer : null, amount_cents: s.amount_total }, { onConflict: 'stripe_session_id' });
    await admin.from('bb_profiles').update({ plan, ai_credits_used: 0 }).eq('id', userId);
    await admin.from('bb_notifications').insert({ user_id: userId, title: `Your ${plan} plan is active`, body: 'Payment confirmed by Stripe. Thank you!' });
  }
  if (event.type === 'customer.subscription.deleted') {
    const cust = (event.data.object as Stripe.Subscription).customer as string;
    const { data: rows } = await admin.from('bb_subscriptions').select('user_id').eq('stripe_customer_id', cust);
    for (const r of rows ?? []) { await admin.from('bb_subscriptions').update({ status: 'canceled' }).eq('user_id', r.user_id).eq('stripe_customer_id', cust); await admin.from('bb_profiles').update({ plan: 'trial' }).eq('id', r.user_id); }
  }
  return NextResponse.json({ received: true });
}
