import type { Invoice, Lead, Plan, Subscription, Tenant, Ticket } from './types';

export const PLAN_PRICE: Record<Plan, number> = { Starter: 6000, Growth: 18000, Business: 45000, Enterprise: 90000 };
export const pkr = (n: number) => 'PKR ' + n.toLocaleString('en-PK');
export const uid = () => Math.random().toString(36).slice(2, 9);
export const wa = (phone: string, text: string) => `https://wa.me/${phone.replace(/[^0-9]/g, '').replace(/^0/, '92')}?text=${encodeURIComponent(text)}`;

/** Monthly recurring revenue: yearly plans count as amount/12, trials excluded. */
export const mrr = (subs: Subscription[]) => Math.round(subs.filter((s) => s.status === 'Active' || s.status === 'Past Due').reduce((a, s) => a + (s.cycle === 'Yearly' ? s.amount / 12 : s.amount), 0));
export const collected = (invoices: Invoice[]) => invoices.filter((i) => i.status === 'Paid').reduce((a, i) => a + i.amount, 0);
export const outstanding = (invoices: Invoice[]) => invoices.filter((i) => i.status !== 'Paid').reduce((a, i) => a + i.amount, 0);
export const leadScore = (l: Lead) => Math.min(98, Math.round(l.urgency * 6 + Math.min(30, l.value / 36000) + ({ New: 2, Qualified: 8, Demo: 14, Negotiation: 20, Won: 25, Lost: 0 } as const)[l.stage]));

/** AI-style platform health: tenant health, billing success, support load. */
export function platformScore(tenants: Tenant[], invoices: Invoice[], tickets: Ticket[]) {
  const health = tenants.length ? tenants.reduce((a, t) => a + t.health, 0) / tenants.length : 0;
  const paidRatio = invoices.length ? invoices.filter((i) => i.status === 'Paid').length / invoices.length : 1;
  const openUrgent = tickets.filter((t) => t.status !== 'Resolved' && (t.priority === 'Urgent' || t.priority === 'High')).length;
  return Math.max(0, Math.min(100, Math.round(health * 0.6 + paidRatio * 30 + 10 - openUrgent * 4)));
}
export const badge = (s: string) => s === 'Active' || s === 'Paid' || s === 'Resolved' || s === 'Won' ? 'bg-emerald-100 text-emerald-800' : s === 'Trial' || s === 'Trialing' || s === 'Pending' || s === 'In Progress' ? 'bg-amber-100 text-amber-800' : s === 'Open' ? 'bg-sky-100 text-sky-800' : 'bg-red-100 text-red-800';
