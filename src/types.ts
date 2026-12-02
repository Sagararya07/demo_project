export type HeadingId = 'lead-generation' | 'networking' | 'reselling';

export type PricingModel =
  | 'Pay per lead'
  | 'Monthly plan'
  | 'Commission on results'
  | 'One-time fee'
  | 'On request';

export type Role = 'searcher' | 'provider';

export interface Listing {
  id: string;
  ownerId: string; // 'demo-provider' for Brooks Growth Partners, otherwise a fictional owner id
  companyName: string;
  heading: HeadingId;
  type: string; // type id, see taxonomy
  shortDescription: string; // max 160 characters
  fullDescription: string;
  services: string[];
  locations: string[]; // city ids
  remote: boolean;
  pricing: PricingModel;
  contactPerson: string;
  email: string;
  phone: string;
  website: string;
  status: 'active' | 'paused';
  createdAt: string; // ISO date
}

export type ProviderEnquiryStatus = 'New' | 'Contacted' | 'Closed';

export interface Enquiry {
  id: string;
  listingId: string;
  providerOwnerId: string;
  providerName: string; // company name of the listing at the time of sending
  senderId: string; // 'demo-searcher' for the demo searching business
  name: string;
  company: string;
  email: string;
  phone: string;
  need: string;
  budget: string;
  timeline: string;
  createdAt: string;
  status: ProviderEnquiryStatus; // status on the provider side
  reply: string; // empty when there is no reply yet
  repliedAt: string | null;
}

export interface City {
  id: string;
  name: string;
  country: 'United States' | 'India';
}

export interface DataState {
  version: string;
  listings: Listing[];
  enquiries: Enquiry[];
}

export interface Session {
  role: Role;
}
