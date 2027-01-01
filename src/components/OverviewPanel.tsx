import type { Invoice, Lead, Subscription, Tenant, Ticket } from '../lib/types';
import { badge, leadScore, mrr, pkr, wa } from '../lib/saas';

export default function OverviewPanel({ score, tenants, subs, invoices, leads, tickets }: { score: number; tenants: Tenant[]; subs: Subscription[]; invoices: Invoice[]; leads: Lead[]; tickets: Ticket[] }) {
  const alerts = [
    ...tenants.filter((t) => t.status === 'Past Due').map((t) => ({ kind: 'Past due tenant', text: `${t.name} (${t.plan}) — payment overdue, health ${t.health}%` })),
    ...tenants.filter((t) => t.seatsUsed / t.seats >= 0.9 && t.status === 'Active').map((t) => ({ kind: 'Seat limit', text: `${t.name} using ${t.seatsUsed}/${t.seats} seats — upsell opportunity` })),
    ...invoices.filter((i) => i.status === 'Overdue' || i.status === 'Failed').map((i) => ({ kind: 'Billing', text: `${i.id} ${i.tenant} — ${pkr(i.amount)} ${i.status.toLowerCase()}` })),
    ...tickets.filter((t) => t.status !== 'Resolved' && t.priority === 'Urgent').map((t) => ({ kind: 'Urgent ticket', text: `${t.id} ${t.tenant}: ${t.subject} (SLA ${t.slaHours}h)` })),
  ];
  const hot = [...leads].filter((l) => l.stage !== 'Won' && l.stage !== 'Lost').sort((a, b) => leadScore(b) - leadScore(a)).slice(0, 3);
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <section className="card text-center">
        <p className="label">AI Platform Health Score</p>
        <p className="text-6xl font-extrabold text-[#172333]">{score}<span className="text-2xl text-[#d9b8a5]">/100</span></p>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-[#f8ede5]"><div className="h-full rounded-full bg-[#172333]" style={{ width: `${score}%` }} /></div>
        <p className="mt-3 text-sm text-slate-600">Tenant health, billing success and support load, computed live from your data.</p>
        <p className="mt-2 text-sm font-bold text-[#172333]">MRR {pkr(mrr(subs))} · ARR {pkr(mrr(subs) * 12)}</p>
      </section>
      <section className="card lg:col-span-2">
        <h2 className="text-lg font-extrabold text-[#172333]">Needs attention now</h2>
        <ul className="mt-3 space-y-2">
          {alerts.length === 0 && <li className="text-sm text-slate-600">All clear — no billing, seat or support alerts.</li>}
          {alerts.map((a, i) => <li key={i} className="flex gap-2 text-sm"><span className="rounded-full bg-[#e8cfc0] px-2 py-0.5 text-xs font-bold text-[#172333]">{a.kind}</span><span>{a.text}</span></li>)}
        </ul>
      </section>
      <section className="card lg:col-span-3">
        <h2 className="text-lg font-extrabold text-[#172333]">Hottest CRM leads (AI score)</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {hot.map((l) => (
            <article key={l.id} className="rounded-xl bg-[#f8ede5] p-4">
              <p className="font-bold text-[#172333]">{l.company} <span className="float-right rounded-full bg-[#172333] px-2 py-0.5 text-xs text-white">{leadScore(l)}%</span></p>
              <p className="text-sm text-slate-600">{l.name} · {pkr(l.value)}/year · via {l.source}</p>
              <p className="mt-1"><span className={`rounded-full px-2 py-0.5 text-xs font-bold ${badge(l.stage)}`}>{l.stage}</span></p>
              <a className="btn-soft mt-3 inline-block" target="_blank" rel="noreferrer" href={wa(l.phone, `Assalamualaikum ${l.name}, Ayesha Qaisar here. Following up on the AI SaaS Platform demo for ${l.company}. Shall we schedule the next step?`)}>WhatsApp follow-up</a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
