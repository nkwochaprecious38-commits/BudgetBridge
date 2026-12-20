import { NextResponse } from 'next/server';
import { GoogleGenAI, Type } from '@google/genai';
import { z } from 'zod';
import { supabaseServer, supabaseAdmin } from '@/lib/supabase/server';
import { limitsFor } from '@/lib/plans';
import { variance, totals, forecast, isRevenue } from '@/lib/calc';

export const runtime = 'nodejs';
const Body = z.object({ message: z.string().trim().min(2).max(1500), budgetId: z.string().uuid().optional() });
const Out = z.object({ answer: z.string(), highlights: z.array(z.string()).max(6).default([]), suggested_actions: z.array(z.string()).max(5).default([]) });

export async function POST(req: Request) {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Please enter a question (2–1500 characters).' }, { status: 400 });
  if (!process.env.GEMINI_API_KEY) return NextResponse.json({ error: 'The AI assistant is not configured yet: set GEMINI_API_KEY on the server.' }, { status: 503 });
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return NextResponse.json({ error: 'AI usage metering is not configured: set SUPABASE_SERVICE_ROLE_KEY on the server.' }, { status: 503 });

  const admin = supabaseAdmin();
  const { data: prof } = await admin.from('bb_profiles').select('plan, ai_credits_used, ai_credits_reset_at').eq('id', user.id).single();
  let used = prof?.ai_credits_used ?? 0;
  if (prof && new Date(prof.ai_credits_reset_at) < new Date()) { used = 0; await admin.from('bb_profiles').update({ ai_credits_used: 0, ai_credits_reset_at: new Date(Date.now() + 30 * 864e5).toISOString() }).eq('id', user.id); }
  const limit = limitsFor(prof?.plan ?? 'trial').aiCredits;
  if (used >= limit) return NextResponse.json({ error: `You have used all ${limit} AI credits for this period. Upgrade your plan for more.` }, { status: 402 });

  // Build grounded context from the user's own data (RLS-scoped client).
  let q = sb.from('bb_budgets').select('id,name,fiscal_year,currency').order('created_at', { ascending: false }).limit(1);
  if (parsed.data.budgetId) q = sb.from('bb_budgets').select('id,name,fiscal_year,currency').eq('id', parsed.data.budgetId).limit(1);
  const { data: bs } = await q; const b = bs?.[0];
  let context = 'The user has no budget data yet.';
  if (b) {
    const [{ data: lines }, { data: acts }] = await Promise.all([sb.from('bb_budget_lines').select('category,month,amount').eq('budget_id', b.id), sb.from('bb_actuals').select('category,month,amount').eq('budget_id', b.id)]);
    const done = new Set((acts ?? []).map(a => a.month)); const l = lines ?? [], a = acts ?? [];
    const ytd = l.filter(x => done.has(x.month));
    context = JSON.stringify({ budget: b, months_with_actuals: [...done].sort((x, y) => x - y), ytd_totals: totals(ytd, a), full_year_budget_totals: totals(l, []), variance_by_category_ytd: variance(ytd, a).map(v => ({ category: v.category, type: isRevenue(v.category) ? 'revenue' : 'expense', budget: v.budget, actual: v.actual, favourable_variance: v.variance, variance_pct: Number(v.variancePct.toFixed(1)) })), baseline_full_year_forecast: (({ revenue, expense, net }) => ({ revenue, expense, net }))(forecast(l, a, 0, 0)) });
  }
  const system = `You are BudgetBridge's finance assistant. Answer ONLY using the JSON data provided. All numbers in the data were computed deterministically; quote them exactly and never invent or recompute figures. If the data cannot answer the question, say so. Positive favourable_variance means better than budget. Be concise and practical.`;
  let out;
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const r = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
      contents: `DATA:\n${context}\n\nQUESTION: ${parsed.data.message}`,
      config: { systemInstruction: system, temperature: 0.2, responseMimeType: 'application/json', responseSchema: { type: Type.OBJECT, properties: { answer: { type: Type.STRING }, highlights: { type: Type.ARRAY, items: { type: Type.STRING } }, suggested_actions: { type: Type.ARRAY, items: { type: Type.STRING } } }, required: ['answer'] } },
    });
    out = Out.parse(JSON.parse(r.text ?? '{}'));
  } catch (e: any) {
    console.error('AI error', e?.message);
    return NextResponse.json({ error: 'The AI service could not produce a valid answer. You were not charged a credit. Please try again.' }, { status: 502 });
  }
  await admin.from('bb_profiles').update({ ai_credits_used: used + 1 }).eq('id', user.id);
  await sb.from('bb_ai_messages').insert([{ user_id: user.id, role: 'user', content: parsed.data.message }, { user_id: user.id, role: 'assistant', content: JSON.stringify(out) }]);
  return NextResponse.json({ ...out, credits_used: used + 1, credits_limit: limit });
}
