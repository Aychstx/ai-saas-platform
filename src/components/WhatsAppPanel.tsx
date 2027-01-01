import { useState } from 'react';
import type { MessageLog, Tenant } from '../lib/types';
import { uid, wa } from '../lib/saas';

const TEMPLATES = [
  { name: 'Trial ending', text: (t: Tenant) => `Assalamualaikum ${t.owner}, your AI SaaS Platform trial for ${t.name} ends soon. Upgrade to ${t.plan} to keep your workspace, data and automation running. Reply here and we will set it up for you. — Ayesha Qaisar` },
  { name: 'Payment reminder', text: (t: Tenant) => `Assalamualaikum ${t.owner}, a friendly reminder that the ${t.plan} subscription payment for ${t.name} is due. Paying on time keeps your team seats and automation active. Thank you. — Ayesha Qaisar` },
  { name: 'Seat upgrade offer', text: (t: Tenant) => `Assalamualaikum ${t.owner}, ${t.name} is using ${t.seatsUsed} of ${t.seats} seats. I can upgrade your plan with a loyalty discount before your team hits the limit. Shall I share the details? — Ayesha Qaisar` },
  { name: 'Thank you', text: (t: Tenant) => `Assalamualaikum ${t.owner}, thank you for trusting the AI SaaS Platform for ${t.name}. Your success is our priority — reply anytime you need help. — Ayesha Qaisar` },
];

export default function WhatsAppPanel({ tenants, log, setLog }: { tenants: Tenant[]; log: MessageLog[]; setLog: (l: MessageLog[]) => void }) {
  const [tenantId, setTenantId] = useState(tenants[0]?.id ?? '');
  const [tpl, setTpl] = useState(0);
  const tenant = tenants.find((t) => t.id === tenantId) ?? tenants[0];
  if (!tenant) return <section className="card">Add a tenant first to send WhatsApp messages.</section>;
  const message = TEMPLATES[tpl].text(tenant);
  const send = () => { setLog([{ id: uid(), to: tenant.name, template: TEMPLATES[tpl].name, at: new Date().toLocaleString('en-PK') }, ...log]); window.open(wa(tenant.phone, message), '_blank'); };
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <section className="card h-fit">
        <h2 className="text-lg font-extrabold text-[#172333]">WhatsApp centre</h2>
        <div className="mt-3 space-y-3">
          <div><label className="label">Tenant</label><select className="input" value={tenant.id} onChange={(e) => setTenantId(e.target.value)}>{tenants.map((t) => <option key={t.id} value={t.id}>{t.name} — {t.owner}</option>)}</select></div>
          <div><label className="label">Template</label><select className="input" value={tpl} onChange={(e) => setTpl(Number(e.target.value))}>{TEMPLATES.map((t, i) => <option key={t.name} value={i}>{t.name}</option>)}</select></div>
          <div className="rounded-xl bg-[#f8ede5] p-4 text-sm whitespace-pre-wrap">{message}</div>
          <button className="btn-primary w-full" onClick={send}>Send on WhatsApp</button>
          <p className="text-xs text-slate-500">Honest note: this demo opens WhatsApp with a pre-filled message. The custom full-stack version connects the official WhatsApp Business API for automatic sending.</p>
        </div>
      </section>
      <section className="card h-fit">
        <h2 className="text-lg font-extrabold text-[#172333]">Message log</h2>
        {log.length === 0 ? <p className="mt-3 text-sm text-slate-600">No messages sent yet in this browser.</p> : (
          <ul className="mt-3 space-y-2 text-sm">{log.map((m) => <li key={m.id} className="rounded-xl bg-[#f8ede5] p-3"><b>{m.template}</b> to {m.to}<br /><span className="text-xs text-slate-500">{m.at}</span></li>)}</ul>
        )}
      </section>
    </div>
  );
}
