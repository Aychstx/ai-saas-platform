import type { Plan, Subscription } from '../lib/types';
import { badge, mrr, PLAN_PRICE, pkr } from '../lib/saas';

const PLANS: { name: Plan; seats: string; features: string }[] = [
  { name: 'Starter', seats: '5 seats', features: 'Core dashboard, WhatsApp alerts, email support' },
  { name: 'Growth', seats: '15 seats', features: 'CRM, automation, priority support' },
  { name: 'Business', seats: '40 seats', features: 'Multi-branch, advanced analytics, API access' },
  { name: 'Enterprise', seats: 'Unlimited', features: 'Custom roles, SLA, dedicated success manager' },
];

export default function SubscriptionsPanel({ subs, setSubs }: { subs: Subscription[]; setSubs: (s: Subscription[]) => void }) {
  const toggle = (s: Subscription) => setSubs(subs.map((x) => x.id === s.id ? { ...x, autoRenew: !x.autoRenew } : x));
  const cancel = (s: Subscription) => setSubs(subs.map((x) => x.id === s.id ? { ...x, status: x.status === 'Cancelled' ? 'Active' : 'Cancelled' } : x));
  return (
    <div className="space-y-5">
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((p) => (
          <article key={p.name} className={`card ${p.name === 'Business' ? 'ring-2 ring-[#172333]' : ''}`}>
            <p className="label">{p.name}{p.name === 'Business' ? ' · Most popular' : ''}</p>
            <p className="text-2xl font-extrabold text-[#172333]">{pkr(PLAN_PRICE[p.name])}<span className="text-sm font-semibold text-slate-500">/month</span></p>
            <p className="mt-1 text-sm font-bold">{p.seats}</p><p className="text-sm text-slate-600">{p.features}</p>
            <p className="mt-2 text-xs text-slate-500">{subs.filter((s) => s.plan === p.name && s.status !== 'Cancelled').length} tenant(s) on this plan</p>
          </article>
        ))}
      </section>
      <section className="card">
        <h2 className="text-lg font-extrabold text-[#172333]">Subscriptions · MRR {pkr(mrr(subs))} · ARR {pkr(mrr(subs) * 12)}</h2>
        <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm">
          <thead><tr className="border-b border-[#e8cfc0] text-[#172333]"><th className="py-2">Tenant</th><th>Plan</th><th>Cycle</th><th>Amount</th><th>Renews</th><th>Status</th><th>Auto-renew</th><th></th></tr></thead>
          <tbody>{subs.map((s) => (
            <tr key={s.id} className="border-b border-[#f8ede5]">
              <td className="py-2 font-semibold">{s.tenant}</td><td>{s.plan}</td><td>{s.cycle}</td><td>{pkr(s.amount)}</td><td>{s.renews}</td>
              <td><span className={`rounded-full px-2 py-0.5 text-xs font-bold ${badge(s.status)}`}>{s.status}</span></td>
              <td><button className="btn-soft" onClick={() => toggle(s)}>{s.autoRenew ? 'On' : 'Off'}</button></td>
              <td><button className="btn-soft" onClick={() => cancel(s)}>{s.status === 'Cancelled' ? 'Reactivate' : 'Cancel'}</button></td>
            </tr>))}
          </tbody></table></div>
        <p className="mt-3 text-xs text-slate-500">Yearly plans count as amount ÷ 12 in MRR. Trials are excluded until they convert.</p>
      </section>
    </div>
  );
}
