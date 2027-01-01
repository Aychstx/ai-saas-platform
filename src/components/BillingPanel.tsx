import { useState } from 'react';
import type { Invoice } from '../lib/types';
import { badge, collected, outstanding, pkr } from '../lib/saas';

export default function BillingPanel({ invoices, setInvoices }: { invoices: Invoice[]; setInvoices: (i: Invoice[]) => void }) {
  const [filter, setFilter] = useState('All');
  const list = invoices.filter((i) => filter === 'All' || i.status === filter);
  const mark = (inv: Invoice) => setInvoices(invoices.map((x) => x.id === inv.id ? { ...x, status: 'Paid' } : x));
  const retry = (inv: Invoice) => setInvoices(invoices.map((x) => x.id === inv.id ? { ...x, status: 'Pending' } : x));
  return (
    <section className="card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-extrabold text-[#172333]">Billing & invoices</h2>
        <div className="flex gap-2">{['All', 'Paid', 'Pending', 'Overdue', 'Failed'].map((f) => <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-3 py-1 text-xs font-bold ${filter === f ? 'bg-[#172333] text-white' : 'bg-[#f8ede5] text-[#172333]'}`}>{f}</button>)}</div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-emerald-50 p-4"><p className="label">Collected</p><p className="text-xl font-extrabold">{pkr(collected(invoices))}</p></div>
        <div className="rounded-xl bg-amber-50 p-4"><p className="label">Outstanding</p><p className="text-xl font-extrabold">{pkr(outstanding(invoices))}</p></div>
        <div className="rounded-xl bg-[#f8ede5] p-4"><p className="label">Collection rate</p><p className="text-xl font-extrabold">{invoices.length ? Math.round((invoices.filter((i) => i.status === 'Paid').length / invoices.length) * 100) : 0}%</p></div>
      </div>
      <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm">
        <thead><tr className="border-b border-[#e8cfc0] text-[#172333]"><th className="py-2">Invoice</th><th>Tenant</th><th>Plan</th><th>Amount</th><th>Method</th><th>Due</th><th>Status</th><th></th></tr></thead>
        <tbody>{list.map((i) => (
          <tr key={i.id} className="border-b border-[#f8ede5]">
            <td className="py-2 font-bold">{i.id}</td><td>{i.tenant}</td><td>{i.plan}</td><td>{pkr(i.amount)}</td><td>{i.method}</td><td>{i.due}</td>
            <td><span className={`rounded-full px-2 py-0.5 text-xs font-bold ${badge(i.status)}`}>{i.status}</span></td>
            <td className="space-x-1">{i.status !== 'Paid' && <button className="btn-soft" onClick={() => mark(i)}>Mark paid</button>}{(i.status === 'Failed' || i.status === 'Overdue') && <button className="btn-soft" onClick={() => retry(i)}>Retry charge</button>}</td>
          </tr>))}
        </tbody></table></div>
      <button className="btn-primary mt-4" onClick={() => window.print()}>Print billing report</button>
      <p className="mt-2 text-xs text-slate-500">Demo billing only — the custom full-stack version connects card, EasyPaisa and bank payments with automatic dunning.</p>
    </section>
  );
}
