import { useState } from 'react';
import type { Plan, Tenant } from '../lib/types';
import { badge, PLAN_PRICE, pkr, uid, wa } from '../lib/saas';

export default function TenantsPanel({ tenants, setTenants }: { tenants: Tenant[]; setTenants: (t: Tenant[]) => void }) {
  const [q, setQ] = useState(''); const [name, setName] = useState(''); const [owner, setOwner] = useState(''); const [phone, setPhone] = useState(''); const [city, setCity] = useState('Lahore'); const [plan, setPlan] = useState<Plan>('Growth');
  const list = tenants.filter((t) => (t.name + t.owner + t.city + t.plan).toLowerCase().includes(q.toLowerCase()));
  const add = () => { if (!name.trim() || !owner.trim()) return; setTenants([{ id: uid(), name, owner, phone: phone || '0300 0000000', city, plan, seats: plan === 'Enterprise' ? 100 : plan === 'Business' ? 40 : plan === 'Growth' ? 15 : 5, seatsUsed: 1, status: 'Trial', health: 70, joined: 'Jan 2027' }, ...tenants]); setName(''); setOwner(''); setPhone(''); };
  const cycle = (t: Tenant) => setTenants(tenants.map((x) => x.id === t.id ? { ...x, status: x.status === 'Active' ? 'Suspended' : 'Active' } : x));
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <section className="card h-fit">
        <h2 className="text-lg font-extrabold text-[#172333]">Onboard tenant</h2>
        <div className="mt-3 space-y-3">
          <div><label className="label">Business name</label><input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Bright Academy" /></div>
          <div><label className="label">Owner</label><input className="input" value={owner} onChange={(e) => setOwner(e.target.value)} /></div>
          <div><label className="label">WhatsApp</label><input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0300 1234567" /></div>
          <div className="grid grid-cols-2 gap-2">
            <div><label className="label">City</label><input className="input" value={city} onChange={(e) => setCity(e.target.value)} /></div>
            <div><label className="label">Plan</label><select className="input" value={plan} onChange={(e) => setPlan(e.target.value as Plan)}>{(Object.keys(PLAN_PRICE) as Plan[]).map((p) => <option key={p}>{p}</option>)}</select></div>
          </div>
          <p className="text-sm text-slate-600">{plan}: {pkr(PLAN_PRICE[plan])}/month, starts on a free trial.</p>
          <button className="btn-primary w-full" onClick={add}>Create tenant workspace</button>
        </div>
      </section>
      <section className="card lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-lg font-extrabold text-[#172333]">Tenants ({list.length})</h2><input className="input max-w-xs" placeholder="Search tenant, owner, city, plan" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {list.map((t) => (
            <article key={t.id} className="rounded-xl bg-[#f8ede5] p-4">
              <p className="font-bold text-[#172333]">{t.name} <span className={`float-right rounded-full px-2 py-0.5 text-xs font-bold ${badge(t.status)}`}>{t.status}</span></p>
              <p className="text-sm text-slate-600">{t.owner} · {t.city} · since {t.joined}</p>
              <p className="mt-1 text-sm"><b>{t.plan}</b> · {pkr(PLAN_PRICE[t.plan])}/mo · health <b>{t.health}%</b></p>
              <p className="mt-2 text-xs font-bold text-[#172333]">Seats {t.seatsUsed}/{t.seats}</p>
              <div className="h-2 overflow-hidden rounded-full bg-white"><div className={`h-full ${t.seatsUsed / t.seats >= 0.9 ? 'bg-red-400' : 'bg-[#172333]'}`} style={{ width: `${Math.min(100, (t.seatsUsed / t.seats) * 100)}%` }} /></div>
              <div className="mt-3 flex gap-2">
                <a className="btn-soft" target="_blank" rel="noreferrer" href={wa(t.phone, `Assalamualaikum ${t.owner}, Ayesha Qaisar here from the AI SaaS Platform team. How is ${t.name} finding the ${t.plan} plan?`)}>WhatsApp</a>
                <button className="btn-soft" onClick={() => cycle(t)}>{t.status === 'Active' ? 'Suspend' : 'Activate'}</button>
                <button className="btn-soft" onClick={() => setTenants(tenants.filter((x) => x.id !== t.id))}>Remove</button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
