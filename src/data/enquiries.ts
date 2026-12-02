import type { Enquiry } from '../types';
import { DEMO_PROVIDER_ID, DEMO_SEARCHER_ID } from './listings';

// Invented people and companies. Emails use example.com; phones are fake.
const D = (day: number, hour = 10) => new Date(Date.UTC(2026, 10, day, hour, 0, 0)).toISOString();

export const SEED_ENQUIRIES: Enquiry[] = [
  // ---- Sitting in the demo provider's inbox (sent by other fictional businesses) ----
  {
    id: 'e-in-1', listingId: 'l-brooks-events', providerOwnerId: DEMO_PROVIDER_ID,
    providerName: 'Brooks Growth Partners - Event Planning', senderId: 'seed-sender-1',
    name: 'Anita Deshmukh', company: 'Greenleaf Packaging', email: 'anita.deshmukh@example.com', phone: '+91 00000 00901',
    need: 'We want a one-day customer meet-up for about 120 guests in Mumbai in January. We need venue, lunch and a short speaker slot.',
    budget: '$5,000 to $20,000', timeline: 'In 1 to 3 months',
    createdAt: D(24, 8), status: 'New', reply: '', repliedAt: null,
  },
  {
    id: 'e-in-2', listingId: 'l-brooks-resale', providerOwnerId: DEMO_PROVIDER_ID,
    providerName: 'Brooks Growth Partners - Resale Launch', senderId: 'seed-sender-2',
    name: 'Marcus Webb', company: 'Cedar Row Goods', email: 'marcus.webb@example.com', phone: '',
    need: 'We are two people starting to sell used office furniture in Seattle. Can you help with pricing and where to list?',
    budget: 'Under $1,000', timeline: 'As soon as possible',
    createdAt: D(23, 14), status: 'Contacted', reply: 'Thanks Marcus. We can start with a pricing sheet this week. I will send two times for a short call.', repliedAt: D(24, 9),
  },
  {
    id: 'e-in-3', listingId: 'l-brooks-realestate', providerOwnerId: DEMO_PROVIDER_ID,
    providerName: 'Brooks Growth Partners - Property Leads', senderId: 'seed-sender-3',
    name: 'Hailey Foster', company: 'Lakeview Homes Team', email: 'hailey.foster@example.com', phone: '+1 555 0177',
    need: 'Our small team in Chicago wants about 30 seller enquiries a month. Can you share how the monthly plan works?',
    budget: '$1,000 to $5,000', timeline: 'Within a month',
    createdAt: D(21, 11), status: 'Closed', reply: 'Thanks Hailey. The plan starts at 20 leads a month. I have sent details by email.', repliedAt: D(21, 16),
  },
  {
    id: 'e-in-4', listingId: 'l-brooks-b2b', providerOwnerId: DEMO_PROVIDER_ID,
    providerName: 'Brooks Growth Partners - B2B Meetings', senderId: 'seed-sender-4',
    name: 'Sunil Rao', company: 'Pinecrest Software Services', email: 'sunil.rao@example.com', phone: '+91 00000 00902',
    need: 'We sell payroll software to firms with 50 to 200 staff in Bengaluru. We would like ten booked meetings a month.',
    budget: 'Not sure yet', timeline: 'Within a month',
    createdAt: D(25, 7), status: 'New', reply: '', repliedAt: null,
  },

  // ---- Already sent by the demo searching business (Sharma Interiors) ----
  {
    id: 'e-out-1', listingId: 'l-hi-3', providerOwnerId: 'seed-owner',
    providerName: 'Gharsetu Renovation Leads', senderId: DEMO_SEARCHER_ID,
    name: 'Riya Sharma', company: 'Sharma Interiors', email: 'riya.sharma@example.com', phone: '+91 00000 00800',
    need: 'We are an interior design studio and want a steady flow of renovation enquiries in Pune and Mumbai, about 15 a month.',
    budget: '$1,000 to $5,000', timeline: 'Within a month',
    createdAt: D(22, 9), status: 'Contacted', reply: 'Hello Riya, we can send 15 qualified renovation leads a month in Pune and Mumbai. I will email a sample report today.', repliedAt: D(23, 10),
  },
  {
    id: 'e-out-2', listingId: 'l-es-1', providerOwnerId: 'seed-owner',
    providerName: 'RSVP Ridge', senderId: DEMO_SEARCHER_ID,
    name: 'Riya Sharma', company: 'Sharma Interiors', email: 'riya.sharma@example.com', phone: '',
    need: 'We host a monthly design talk with about 60 guests. We need simple sign-up pages and reminder emails.',
    budget: 'Under $1,000', timeline: 'Just exploring',
    createdAt: D(24, 13), status: 'New', reply: '', repliedAt: null,
  },
];
