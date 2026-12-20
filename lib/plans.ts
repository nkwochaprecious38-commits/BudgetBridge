export type PlanId = 'starter' | 'growth' | 'scale';
export const PLANS = [
  { id: 'starter' as PlanId, name: 'Starter', price: 47, tag: 'For solo finance leads', link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER || 'https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00',
    users: 2, integrations: 1, budgets: 3, aiCredits: 50,
    features: ['BudgetBridge OS workspace', 'Unlimited dashboards & reports', '2 users', '1 integration', '3 active budgets', '50 AI credits / month', 'Standard support'] },
  { id: 'growth' as PlanId, name: 'Growth', price: 57, tag: 'Most popular', popular: true, link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH || 'https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01',
    users: 5, integrations: 3, budgets: 10, aiCredits: 250,
    features: ['Everything in Starter', '5 users', '3 integrations', '10 active budgets', '250 AI credits / month', 'Scenario forecasting', 'Priority support'] },
  { id: 'scale' as PlanId, name: 'Scale', price: 97, tag: 'For multi-entity teams', link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE || 'https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02',
    users: 15, integrations: 10, budgets: 9999, aiCredits: 1000,
    features: ['Everything in Growth', '15 users', '10 integrations', 'Unlimited budgets', '1,000 AI credits / month', 'Multi-entity consolidation', 'Dedicated success manager'] },
];
export const TRIAL = { name: 'Free trial', users: 1, integrations: 1, budgets: 1, aiCredits: 10 };
export const limitsFor = (plan: string) => PLANS.find(p => p.id === plan) ?? { ...TRIAL, id: 'trial', price: 0 };
// Webhook maps verified Stripe amounts (cents) to plans
export const PLAN_BY_AMOUNT: Record<number, PlanId> = { 4700: 'starter', 5700: 'growth', 9700: 'scale' };
export const payLink = (link: string, userId?: string, email?: string) => {
  const u = new URL(link);
  if (userId) u.searchParams.set('client_reference_id', userId);
  if (email) u.searchParams.set('prefilled_email', email);
  return u.toString();
};
