import { useState } from 'react';
import type { Lead } from '../lib/types';
import { badge, leadScore, pkr, uid, wa } from '../lib/saas';

const STAGES: Lead['stage'][] = ['New', 'Qualified', 'Demo', 'Negotiation', 'Won', 'Lost'];

export default function CrmPanel({ leads, setLeads }: { leads: Lead[]; setLeads: (l: Lead[]) => void }) {
  const [company, setCompany] = useState(''); const [name, setName] = useState(''); const [phone, setPhone] = useState(''); const [value, setValue] = useState(216000);
  const move = (l: Lead, dir: number) => { const i = Math.max(0, Math.min(STAGES.length - 1, STAGES.indexOf(l.stage) + dir)); setLeads(leads.map((x) => x.id === l.id ? { ...x, stage: STAGES[i] } : x)); };
  const add = () => { if (!company.trim() || !name.trim()) return; setLeads([{ id: uid(), name, company, phone: phone || '0300 0000000', value, stage: 'New', source: 'Website', urgency: 7 }, ...leads]); setCompany(''); setName(''); setPhone(''); };
  const pipeline = leads.filter((l) => l.stage !== 'Won' && l.stage !== 'Lost').reduce((a, l) => a + l.value, 0);
  return (
    <div className="space-y-5">
      <section className="card">
        <h2 className="text-lg font-extrabold text-[#172333]">Add lead · open pipeline {pkr(pipeline)}/year</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          <input className="input" placeholder="Company" value={company} onChange={(e) => setCompany(e.target.value)} />
          <input className="input" placeholder="Contact name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="input" placeholder="WhatsApp" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <input className="input" type="number" value={value} onChange={(e) => setValue(Number(e.target.value))} />
          <button className="btn-primary" onClick={add}>Add lead</button>
        </div>
      </section>
      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {[...leads].sort((a, b) => leadScore(b) - leadScore(a)).map((l) => (
          <article key={l.id} className="card">
            <p className="font-bold text-[#172333]">{l.company} <span className="float-right rounded-full bg-[#172333] px-2 py-0.5 text-xs text-white">AI {leadScore(l)}%</span></p>
            <p className="text-sm text-slate-600">{l.name} · via {l.source} · urgency {l.urgency}/10</p>
            <p className="mt-1 text-sm font-bold">{pkr(l.value)}/year <span className={`ml-1 rounded-full px-2 py-0.5 text-xs font-bold ${badge(l.stage)}`}>{l.stage}</span></p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button className="btn-soft" onClick={() => move(l, -1)}>Back</button>
              <button className="btn-soft" onClick={() => move(l, 1)}>Next stage</button>
              <a className="btn-soft" target="_blank" rel="noreferrer" href={wa(l.phone, `Assalamualaikum ${l.name}, Ayesha Qaisar here. Thank you for your interest in the AI SaaS Platform for ${l.company}. When suits you for a short demo?`)}>WhatsApp</a>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
