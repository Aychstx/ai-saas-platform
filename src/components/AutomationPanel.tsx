import { useState } from 'react';
import type { Workflow } from '../lib/types';
import { uid } from '../lib/saas';

export default function AutomationPanel({ workflows, setWorkflows }: { workflows: Workflow[]; setWorkflows: (w: Workflow[]) => void }) {
  const [name, setName] = useState(''); const [trigger, setTrigger] = useState(''); const [action, setAction] = useState('');
  const add = () => { if (!name.trim() || !trigger.trim() || !action.trim()) return; setWorkflows([{ id: uid(), name, trigger, action, runs: 0, savedHours: 0, active: true }, ...workflows]); setName(''); setTrigger(''); setAction(''); };
  const run = (w: Workflow) => setWorkflows(workflows.map((x) => x.id === w.id ? { ...x, runs: x.runs + 1, savedHours: x.savedHours + 1 } : x));
  return (
    <div className="space-y-5">
      <section className="card">
        <h2 className="text-lg font-extrabold text-[#172333]">AI automation centre · {workflows.reduce((a, w) => a + w.runs, 0)} runs · {workflows.reduce((a, w) => a + w.savedHours, 0)} hours saved</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <input className="input" placeholder="Workflow name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="input" placeholder="When this happens (trigger)" value={trigger} onChange={(e) => setTrigger(e.target.value)} />
          <input className="input" placeholder="Do this automatically (action)" value={action} onChange={(e) => setAction(e.target.value)} />
          <button className="btn-primary" onClick={add}>Create workflow</button>
        </div>
      </section>
      <section className="grid gap-3 md:grid-cols-2">
        {workflows.map((w) => (
          <article key={w.id} className="card">
            <p className="font-bold text-[#172333]">{w.name} <span className={`float-right rounded-full px-2 py-0.5 text-xs font-bold ${w.active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}>{w.active ? 'Active' : 'Paused'}</span></p>
            <p className="mt-1 text-sm text-slate-600"><b>When:</b> {w.trigger}<br /><b>Then:</b> {w.action}</p>
            <p className="mt-2 text-sm font-bold">{w.runs} runs · {w.savedHours}h saved</p>
            <div className="mt-3 flex gap-2">
              <button className="btn-soft" onClick={() => setWorkflows(workflows.map((x) => x.id === w.id ? { ...x, active: !x.active } : x))}>{w.active ? 'Pause' : 'Activate'}</button>
              {w.active && <button className="btn-soft" onClick={() => run(w)}>Run now</button>}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
