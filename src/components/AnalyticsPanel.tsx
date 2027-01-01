import type { Invoice, Lead, Subscription, Tenant, Ticket } from '../lib/types';
import { collected, mrr, outstanding, pkr } from '../lib/saas';

function Bars({ title, rows }: { title: string; rows: [string, number, string][] }) {
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return (
    <section className="card"><h3 className="font-extrabold text-[#172333]">{title}</h3>
      <div className="mt-3 space-y-2">{rows.map(([label, value, display]) => (
        <div key={label}><div className="flex justify-between text-xs font-semibold"><span>{label}</span><span>{display}</span></div>
        <div className="h-2.5 overflow-hidden rounded-full bg-[#f8ede5]"><div className="h-full rounded-full bg-[#172333]" style={{ width: `${(value / max) * 100}%` }} /></div></div>
      ))}</div>
    </section>
  );
}

export default function AnalyticsPanel({ tenants, subs, invoices, leads, tickets }: { tenants: Tenant[]; subs: Subscription[]; invoices: Invoice[]; leads: Lead[]; tickets: Ticket[] }) {
  const plans = ['Starter', 'Growth', 'Business', 'Enterprise'].map((p): [string, number, string] => { const n = tenants.filter((t) => t.plan === p).length; return [p, n, `${n} tenants`]; });
  const cities = [...new Set(tenants.map((t) => t.city))].map((c): [string, number, string] => { const n = tenants.filter((t) => t.city === c).length; return [c, n, `${n}`]; });
  const stages = ['New', 'Qualified', 'Demo', 'Negotiation', 'Won'].map((s): [string, number, string] => { const v = leads.filter((l) => l.stage === s).reduce((a, l) => a + l.value, 0); return [s, v, pkr(v)]; });
  const ticketRows = ['Open', 'In Progress', 'Resolved'].map((s): [string, number, string] => { const n = tickets.filter((t) => t.status === s).length; return [s, n, `${n}`]; });
  const active = tenants.filter((t) => t.status === 'Active').length;
  return (
    <div className="space-y-5">
      <section className="card">
        <h2 className="text-lg font-extrabold text-[#172333]">SaaS analytics</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-center">
          {[['MRR', pkr(mrr(subs))], ['ARR', pkr(mrr(subs) * 12)], ['Collected', pkr(collected(invoices))], ['Outstanding', pkr(outstanding(invoices))], ['Active tenants', `${active}/${tenants.length}`], ['Avg tenant health', `${tenants.length ? Math.round(tenants.reduce((a, t) => a + t.health, 0) / tenants.length) : 0}%`], ['Seats used', `${tenants.reduce((a, t) => a + t.seatsUsed, 0)}/${tenants.reduce((a, t) => a + t.seats, 0)}`], ['Open tickets', `${tickets.filter((t) => t.status !== 'Resolved').length}`]].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-[#f8ede5] p-4"><p className="label">{k}</p><p className="text-lg font-extrabold text-[#172333]">{v}</p></div>
          ))}
        </div>
        <button className="btn-primary mt-4" onClick={() => window.print()}>Print analytics report</button>
      </section>
      <div className="grid gap-5 md:grid-cols-2">
        <Bars title="Tenants by plan" rows={plans} />
        <Bars title="Tenants by city" rows={cities} />
        <Bars title="CRM pipeline value by stage" rows={stages} />
        <Bars title="Support tickets by status" rows={ticketRows} />
      </div>
    </div>
  );
}
