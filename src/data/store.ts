// The data layer. This is the ONLY module that reads or writes app data
// (listings, enquiries, and the demo session). A real backend could replace
// the functions in this file without touching the screens.
import type { DataState, Enquiry, Listing, ProviderEnquiryStatus, Role } from '../types';
import { DATA_VERSION, SESSION_KEY, STORAGE_KEY } from '../config';
import { makeSeedState } from './seed';
import { DEMO_PROVIDER_ID, DEMO_SEARCHER_ID } from './listings';

// ---------- storage with safe fallback ----------

type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

function getStorage(): StorageLike | null {
  try {
    const s = (globalThis as { localStorage?: Storage }).localStorage;
    if (!s) return null;
    const probe = '__bizfinder_probe__';
    s.setItem(probe, '1');
    s.removeItem(probe);
    return s;
  } catch {
    return null;
  }
}

function readJSON<T>(key: string): T | null {
  try {
    const raw = getStorage()?.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeJSON(key: string, value: unknown): void {
  try {
    getStorage()?.setItem(key, JSON.stringify(value));
  } catch {
    // Storage is full or blocked. The app keeps working from memory.
  }
}

// ---------- state ----------

let state: DataState = load();
let session: Role | null = loadSession();
const listeners = new Set<() => void>();

function isValidState(s: unknown): s is DataState {
  const d = s as DataState | null;
  return !!d && d.version === DATA_VERSION && Array.isArray(d.listings) && Array.isArray(d.enquiries);
}

function load(): DataState {
  const saved = readJSON<DataState>(STORAGE_KEY);
  if (isValidState(saved)) return saved;
  const fresh = makeSeedState();
  writeJSON(STORAGE_KEY, fresh);
  return fresh;
}

function loadSession(): Role | null {
  const r = readJSON<{ role: Role }>(SESSION_KEY);
  return r && (r.role === 'searcher' || r.role === 'provider') ? r.role : null;
}

function commit(next: DataState): void {
  state = next;
  writeJSON(STORAGE_KEY, state);
  listeners.forEach((l) => l());
}

export function subscribe(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Snapshot is replaced (never mutated) on every change, so React can compare by reference. */
export function getState(): DataState {
  return state;
}

export function getSession(): Role | null {
  return session;
}

export function setSession(role: Role | null): void {
  session = role;
  if (role) writeJSON(SESSION_KEY, { role });
  else {
    try {
      getStorage()?.removeItem(SESSION_KEY);
    } catch {
      /* ignore */
    }
  }
  listeners.forEach((l) => l());
}

export function resetDemoData(): void {
  commit(makeSeedState());
}

let counter = 0;
function newId(prefix: string): string {
  counter += 1;
  return `${prefix}-${Date.now().toString(36)}-${counter}`;
}

// ---------- who is who in the demo ----------

export const OWNER_ID_FOR_ROLE = { provider: DEMO_PROVIDER_ID, searcher: DEMO_SEARCHER_ID } as const;

// ---------- listings ----------

export type ListingInput = Omit<Listing, 'id' | 'ownerId' | 'createdAt' | 'status'> & {
  status?: Listing['status'];
};

export function getListings(): Listing[] {
  return state.listings;
}

export function getListing(id: string): Listing | undefined {
  return state.listings.find((l) => l.id === id);
}

export function getListingsByOwner(ownerId: string): Listing[] {
  return state.listings
    .filter((l) => l.ownerId === ownerId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function createListing(input: ListingInput, ownerId: string): Listing {
  const listing: Listing = {
    ...input,
    status: input.status ?? 'active',
    id: newId('l'),
    ownerId,
    createdAt: new Date().toISOString(),
  };
  commit({ ...state, listings: [listing, ...state.listings] });
  return listing;
}

export function updateListing(id: string, patch: Partial<ListingInput>): Listing | undefined {
  let updated: Listing | undefined;
  const listings = state.listings.map((l) => {
    if (l.id !== id) return l;
    updated = { ...l, ...patch };
    return updated;
  });
  if (updated) commit({ ...state, listings });
  return updated;
}

export function setListingStatus(id: string, status: Listing['status']): void {
  updateListing(id, { status });
}

export function deleteListing(id: string): void {
  commit({ ...state, listings: state.listings.filter((l) => l.id !== id) });
}

// ---------- enquiries ----------

export interface EnquiryInput {
  listingId: string;
  senderId: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  need: string;
  budget: string;
  timeline: string;
}

export function createEnquiry(input: EnquiryInput): Enquiry | undefined {
  const listing = getListing(input.listingId);
  if (!listing) return undefined;
  const enquiry: Enquiry = {
    ...input,
    id: newId('e'),
    providerOwnerId: listing.ownerId,
    providerName: listing.companyName,
    createdAt: new Date().toISOString(),
    status: 'New',
    reply: '',
    repliedAt: null,
  };
  commit({ ...state, enquiries: [enquiry, ...state.enquiries] });
  return enquiry;
}

function newestFirst(a: Enquiry, b: Enquiry): number {
  return b.createdAt.localeCompare(a.createdAt);
}

export function getEnquiry(id: string): Enquiry | undefined {
  return state.enquiries.find((e) => e.id === id);
}

export function getEnquiriesForProvider(ownerId: string): Enquiry[] {
  return state.enquiries.filter((e) => e.providerOwnerId === ownerId).sort(newestFirst);
}

export function getEnquiriesSentBy(senderId: string): Enquiry[] {
  return state.enquiries.filter((e) => e.senderId === senderId).sort(newestFirst);
}

export function setEnquiryStatus(id: string, status: ProviderEnquiryStatus): void {
  commit({ ...state, enquiries: state.enquiries.map((e) => (e.id === id ? { ...e, status } : e)) });
}

/** Saves a reply. A "New" enquiry becomes "Contacted" because the provider has now answered it. */
export function saveReply(id: string, reply: string): void {
  const text = reply.trim();
  commit({
    ...state,
    enquiries: state.enquiries.map((e) => {
      if (e.id !== id) return e;
      return {
        ...e,
        reply: text,
        repliedAt: text ? new Date().toISOString() : null,
        status: text && e.status === 'New' ? 'Contacted' : e.status,
      };
    }),
  });
}
