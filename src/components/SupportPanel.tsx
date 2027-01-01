import { useState } from 'react';
import type { Ticket } from '../lib/types';
import { badge } from '../lib/saas';

const NEXT: Record<Ticket['status'], Ticket['status']> = { Open: 'In Progress', 'In Progress': 'Resolved', Resolved: 'Open' };

export default function SupportPanel({ tickets, setTickets }: { tickets: Ticket[]; setTickets: (t: Ticket[]) => void }) {
  const [tenant, setTenant] = useState(''); const [subject, setSubject] = useState(''); const [priority, setPriority] = useState<Ticket['priority']>('Medium');
  const add = () => { if (!tenant.trim() || !subject.trim()) return; setTickets([{ id: `SUP-${302 + tickets.length}`, tenant, subject, priority, status: 'Open', slaHours: priority === 'Urgent' ? 4 : priority === 'High' ? 8 : priority === 'Medium' ? 24 : 48 }, ...tickets]); setTenant(''); setSubject(''); };
  return (
    <div className="space-y-5">
      <section className="card">
        <h2 className="text-lg font-extrabold text-[#172333]">Raise support ticket · {tickets.filter((t) => t.status !== 'Resolved').length} open</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <input className="input" placeholder="Tenant" value={tenant} onChange={(e) => setTenant(e.target.value)} />
          <input className="input" placeholder="Issue subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
          <select className="input" value={priority} onChange={(e) => setPriority(e.target.value as Ticket['priority'])}>{['Low', 'Medium', 'High', 'Urgent'].map((p) => <option key={p}>{p}</option>)}</select>
          <button className="btn-primary" onClick={add}>Create ticket</button>
        </div>
      </section>
      <section className="grid gap-3 md:grid-cols-2">
        {tickets.map((t) => (
          <article key={t.id} className="card">
            <p className="font-bold text-[#172333]">{t.id} · {t.tenant}</p>
            <p className="mt-1 text-sm text-slate-700">{t.subject}</p>
            <p className="mt-2 space-x-1">
              <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${t.priority === 'Urgent' || t.priority === 'High' ? 'bg-red-100 text-red-800' : 'bg-[#f8ede5] text-[#172333]'}`}>{t.priority}</span>
              <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${badge(t.status)}`}>{t.status}</span>
              <span className="text-xs text-slate-500">SLA {t.slaHours}h</span>
            </p>
            <button className="btn-soft mt-3" onClick={() => setTickets(tickets.map((x) => x.id === t.id ? { ...x, status: NEXT[x.status] } : x))}>{t.status === 'Resolved' ? 'Reopen' : `Move to ${NEXT[t.status]}`}</button>
          </article>
        ))}
      </section>
    </div>
  );
}
