import type { Invoice, Lead, Subscription, Tenant, Ticket, Workflow } from './types';

// Clearly-labelled sample data for the demo dashboard.
export const seedTenants: Tenant[] = [
  { id: 't1', name: 'Bright Academy Lahore', owner: 'Sara Khan', phone: '0300 1234567', city: 'Lahore', plan: 'Business', seats: 40, seatsUsed: 36, status: 'Active', health: 92, joined: 'Jan 2026' },
  { id: 't2', name: 'CarePlus Clinics', owner: 'Dr Ahmed Raza', phone: '0321 7654321', city: 'Karachi', plan: 'Enterprise', seats: 120, seatsUsed: 104, status: 'Active', health: 88, joined: 'Nov 2025' },
  { id: 't3', name: 'SwiftCart Stores', owner: 'Ali Hamza', phone: '0333 9988776', city: 'Islamabad', plan: 'Growth', seats: 15, seatsUsed: 14, status: 'Past Due', health: 54, joined: 'Mar 2026' },
  { id: 't4', name: 'NestProperties', owner: 'Fatima Noor', phone: '0345 1122334', city: 'Rawalpindi', plan: 'Growth', seats: 20, seatsUsed: 11, status: 'Active', health: 79, joined: 'Feb 2026' },
  { id: 't5', name: 'EduSpark Online', owner: 'Hassan Tariq', phone: '0312 4455667', city: 'Peshawar', plan: 'Starter', seats: 5, seatsUsed: 5, status: 'Trial', health: 67, joined: 'Dec 2026' },
  { id: 't6', name: 'LogiTrack Logistics', owner: 'Usman Ghani', phone: '0301 7788990', city: 'Faisalabad', plan: 'Business', seats: 60, seatsUsed: 48, status: 'Active', health: 84, joined: 'Oct 2025' },
];
export const seedSubscriptions: Subscription[] = [
  { id: 's1', tenant: 'Bright Academy Lahore', plan: 'Business', cycle: 'Monthly', amount: 45000, renews: '12 Jan 2027', status: 'Active', autoRenew: true },
  { id: 's2', tenant: 'CarePlus Clinics', plan: 'Enterprise', cycle: 'Yearly', amount: 1080000, renews: '01 Nov 2027', status: 'Active', autoRenew: true },
  { id: 's3', tenant: 'SwiftCart Stores', plan: 'Growth', cycle: 'Monthly', amount: 18000, renews: '28 Dec 2026', status: 'Past Due', autoRenew: true },
  { id: 's4', tenant: 'NestProperties', plan: 'Growth', cycle: 'Monthly', amount: 18000, renews: '15 Jan 2027', status: 'Active', autoRenew: false },
  { id: 's5', tenant: 'EduSpark Online', plan: 'Starter', cycle: 'Monthly', amount: 6000, renews: '09 Jan 2027', status: 'Trialing', autoRenew: true },
  { id: 's6', tenant: 'LogiTrack Logistics', plan: 'Business', cycle: 'Yearly', amount: 450000, renews: '01 Oct 2027', status: 'Active', autoRenew: true },
];
export const seedInvoices: Invoice[] = [
  { id: 'INV-1042', tenant: 'Bright Academy Lahore', plan: 'Business', amount: 45000, method: 'Bank Transfer', due: '12 Jan 2027', status: 'Pending' },
  { id: 'INV-1041', tenant: 'SwiftCart Stores', plan: 'Growth', amount: 18000, method: 'Card', due: '28 Dec 2026', status: 'Overdue' },
  { id: 'INV-1040', tenant: 'NestProperties', plan: 'Growth', amount: 18000, method: 'EasyPaisa', due: '15 Dec 2026', status: 'Paid' },
  { id: 'INV-1039', tenant: 'CarePlus Clinics', plan: 'Enterprise', amount: 1080000, method: 'Bank Transfer', due: '01 Nov 2026', status: 'Paid' },
  { id: 'INV-1038', tenant: 'LogiTrack Logistics', plan: 'Business', amount: 450000, method: 'Card', due: '01 Oct 2026', status: 'Paid' },
  { id: 'INV-1037', tenant: 'EduSpark Online', plan: 'Starter', amount: 6000, method: 'EasyPaisa', due: '02 Jan 2027', status: 'Failed' },
];
export const seedLeads: Lead[] = [
  { id: 'l1', name: 'Areeba Shah', company: 'City School Network', phone: '0300 5550101', value: 540000, stage: 'Demo', source: 'LinkedIn', urgency: 9 },
  { id: 'l2', name: 'Bilal Ahmed', company: 'MediCare Hospitals', phone: '0321 5550102', value: 1080000, stage: 'Negotiation', source: 'Referral', urgency: 10 },
  { id: 'l3', name: 'Zainab Ali', company: 'StyleHub Fashion', phone: '0333 5550103', value: 216000, stage: 'Qualified', source: 'Website', urgency: 7 },
  { id: 'l4', name: 'Omar Farooq', company: 'BuildRight Developers', phone: '0345 5550104', value: 450000, stage: 'New', source: 'WhatsApp', urgency: 6 },
  { id: 'l5', name: 'Mahnoor Aslam', company: 'LearnFast Academy', phone: '0312 5550105', value: 216000, stage: 'Won', source: 'LinkedIn', urgency: 8 },
];
export const seedWorkflows: Workflow[] = [
  { id: 'w1', name: 'Trial ending reminder', trigger: 'Trial ends in 3 days', action: 'WhatsApp + email with upgrade offer', runs: 128, savedHours: 42, active: true },
  { id: 'w2', name: 'Failed payment recovery', trigger: 'Invoice payment fails', action: 'Retry in 24h, then WhatsApp dunning', runs: 86, savedHours: 35, active: true },
  { id: 'w3', name: 'New tenant onboarding', trigger: 'Tenant signs up', action: 'Create workspace, send setup checklist', runs: 214, savedHours: 96, active: true },
  { id: 'w4', name: 'Churn risk alert', trigger: 'Health score below 60', action: 'Notify success team, book a call', runs: 39, savedHours: 18, active: true },
  { id: 'w5', name: 'Seat limit upsell', trigger: 'Seats 90% full', action: 'Suggest next plan with discount', runs: 57, savedHours: 22, active: false },
];
export const seedTickets: Ticket[] = [
  { id: 'SUP-301', tenant: 'SwiftCart Stores', subject: 'Card payment keeps failing', priority: 'Urgent', status: 'Open', slaHours: 4 },
  { id: 'SUP-300', tenant: 'CarePlus Clinics', subject: 'Add 20 more seats for new branch', priority: 'High', status: 'In Progress', slaHours: 12 },
  { id: 'SUP-299', tenant: 'Bright Academy Lahore', subject: 'Export attendance report to Excel', priority: 'Medium', status: 'In Progress', slaHours: 24 },
  { id: 'SUP-298', tenant: 'NestProperties', subject: 'Change billing email address', priority: 'Low', status: 'Resolved', slaHours: 48 },
  { id: 'SUP-297', tenant: 'LogiTrack Logistics', subject: 'API rate limit increase request', priority: 'High', status: 'Open', slaHours: 8 },
];
