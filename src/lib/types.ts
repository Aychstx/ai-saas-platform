export type Tab = 'Overview' | 'Tenants' | 'Subscriptions' | 'Billing' | 'CRM' | 'Automation' | 'Support' | 'Analytics' | 'WhatsApp';
export type Plan = 'Starter' | 'Growth' | 'Business' | 'Enterprise';
export interface Tenant { id: string; name: string; owner: string; phone: string; city: string; plan: Plan; seats: number; seatsUsed: number; status: 'Active' | 'Trial' | 'Past Due' | 'Suspended'; health: number; joined: string; }
export interface Subscription { id: string; tenant: string; plan: Plan; cycle: 'Monthly' | 'Yearly'; amount: number; renews: string; status: 'Active' | 'Trialing' | 'Past Due' | 'Cancelled'; autoRenew: boolean; }
export interface Invoice { id: string; tenant: string; plan: Plan; amount: number; method: 'Card' | 'EasyPaisa' | 'Bank Transfer'; due: string; status: 'Paid' | 'Pending' | 'Overdue' | 'Failed'; }
export interface Lead { id: string; name: string; company: string; phone: string; value: number; stage: 'New' | 'Qualified' | 'Demo' | 'Negotiation' | 'Won' | 'Lost'; source: string; urgency: number; }
export interface Workflow { id: string; name: string; trigger: string; action: string; runs: number; savedHours: number; active: boolean; }
export interface Ticket { id: string; tenant: string; subject: string; priority: 'Low' | 'Medium' | 'High' | 'Urgent'; status: 'Open' | 'In Progress' | 'Resolved'; slaHours: number; }
export interface MessageLog { id: string; to: string; template: string; at: string; }
