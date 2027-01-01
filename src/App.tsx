import { useState } from 'react';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import OverviewPanel from './components/OverviewPanel';
import TenantsPanel from './components/TenantsPanel';
import SubscriptionsPanel from './components/SubscriptionsPanel';
import BillingPanel from './components/BillingPanel';
import CrmPanel from './components/CrmPanel';
import AutomationPanel from './components/AutomationPanel';
import SupportPanel from './components/SupportPanel';
import AnalyticsPanel from './components/AnalyticsPanel';
import WhatsAppPanel from './components/WhatsAppPanel';
import { useLocalStorage } from './hooks/useLocalStorage';
import { seedInvoices, seedLeads, seedSubscriptions, seedTenants, seedTickets, seedWorkflows } from './lib/data';
import { mrr, outstanding, pkr, platformScore } from './lib/saas';
import type { MessageLog, Tab } from './lib/types';

export default function App() {
  const [tab, setTab] = useState<Tab>('Overview');
  const [tenants, setTenants] = useLocalStorage('saas-tenants', seedTenants);
  const [subs, setSubs] = useLocalStorage('saas-subscriptions', seedSubscriptions);
  const [invoices, setInvoices] = useLocalStorage('saas-invoices', seedInvoices);
  const [leads, setLeads] = useLocalStorage('saas-leads', seedLeads);
  const [workflows, setWorkflows] = useLocalStorage('saas-workflows', seedWorkflows);
  const [tickets, setTickets] = useLocalStorage('saas-tickets', seedTickets);
  const [log, setLog] = useLocalStorage<MessageLog[]>('saas-messages', []);

  const score = platformScore(tenants, invoices, tickets);
  const stats = [
    { value: `${score}/100`, label: 'Platform health score' },
    { value: pkr(mrr(subs)), label: 'Monthly recurring revenue' },
    { value: `${tenants.filter((t) => t.status === 'Active').length}/${tenants.length}`, label: 'Active tenants' },
    { value: pkr(outstanding(invoices)), label: 'Billing outstanding' },
    { value: `${workflows.filter((w) => w.active).length}`, label: 'Automations running' },
    { value: `${tickets.filter((t) => t.status !== 'Resolved').length}`, label: 'Open support tickets' },
  ];

  return (
    <div className="min-h-screen">
      <Header tab={tab} setTab={setTab} />
      <StatsBar stats={stats} />
      <main className="mx-auto max-w-7xl px-4 py-5">
        {tab === 'Overview' && <OverviewPanel score={score} tenants={tenants} subs={subs} invoices={invoices} leads={leads} tickets={tickets} />}
        {tab === 'Tenants' && <TenantsPanel tenants={tenants} setTenants={setTenants} />}
        {tab === 'Subscriptions' && <SubscriptionsPanel subs={subs} setSubs={setSubs} />}
        {tab === 'Billing' && <BillingPanel invoices={invoices} setInvoices={setInvoices} />}
        {tab === 'CRM' && <CrmPanel leads={leads} setLeads={setLeads} />}
        {tab === 'Automation' && <AutomationPanel workflows={workflows} setWorkflows={setWorkflows} />}
        {tab === 'Support' && <SupportPanel tickets={tickets} setTickets={setTickets} />}
        {tab === 'Analytics' && <AnalyticsPanel tenants={tenants} subs={subs} invoices={invoices} leads={leads} tickets={tickets} />}
        {tab === 'WhatsApp' && <WhatsAppPanel tenants={tenants} log={log} setLog={setLog} />}
      </main>
      <footer className="bg-[#172333] py-8 text-center text-sm text-[#e8cfc0]">
        <p className="font-bold text-white">AI SaaS Platform — by Ayesha Qaisar</p>
        <p className="mt-1">Professional Web Developer, Researcher and Mentor · Custom full-stack version: aychstx@gmail.com</p>
        <p className="mt-1 text-white/60">Demo with clearly-labelled sample data. No live payment claim. © 2026 Ayesha Qaisar. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
