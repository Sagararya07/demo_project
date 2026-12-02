import { beforeEach, describe, expect, it } from 'vitest';
import {
  createEnquiry, createListing, deleteListing, getEnquiriesForProvider, getEnquiriesSentBy, getListing,
  getListings, getListingsByOwner, getSession, getState, resetDemoData, saveReply, setEnquiryStatus,
  setListingStatus, setSession, updateListing,
} from './store';
import { DEMO_PROVIDER_ID, DEMO_SEARCHER_ID } from './listings';
import { HEADINGS, ALL_TYPES } from './taxonomy';
import { searchListings, DEFAULT_FILTERS } from '../lib/search';

beforeEach(() => resetDemoData());

const sample = {
  companyName: 'Test Co', heading: 'networking' as const, type: 'communities', shortDescription: 'Short',
  fullDescription: 'Full', services: ['One'], locations: ['austin'], remote: false,
  pricing: 'On request' as const, contactPerson: 'T Person', email: 't@example.com', phone: '+1 555 0100',
  website: 'https://t.example.com',
};

describe('seed data', () => {
  it('has exactly the 3 headings and 14 types from the brief, and no SEO', () => {
    expect(HEADINGS.map((h) => h.name)).toEqual(['Lead generation', 'Networking', 'Reselling']);
    expect(HEADINGS.map((h) => h.types.map((t) => t.name))).toEqual([
      ['Real estate', 'Insurance', 'Healthcare', 'Education', 'B2B', 'Home improvement'],
      ['Membership groups', 'Communities', 'Event organizers', 'Event software'],
      ['Secondhand selling', 'Services for resellers', 'No-stock selling', 'Software and services'],
    ]);
    expect(ALL_TYPES.some((t) => /seo/i.test(t.name))).toBe(false);
  });

  it('has at least 56 listings and at least 4 active per type', () => {
    const all = getListings();
    expect(all.length).toBeGreaterThanOrEqual(56);
    for (const t of ALL_TYPES) {
      const count = all.filter((l) => l.type === t.id && l.status === 'active').length;
      expect(count, t.name).toBeGreaterThanOrEqual(4);
    }
  });

  it('keeps every short description within 160 characters and uses example.com emails', () => {
    for (const l of getListings()) {
      expect(l.shortDescription.length, l.id).toBeLessThanOrEqual(160);
      expect(l.email.endsWith('@example.com'), l.id).toBe(true);
    }
  });

  it('gives the demo provider 8+ listings including the three named ones', () => {
    const mine = getListingsByOwner(DEMO_PROVIDER_ID);
    expect(mine.length).toBeGreaterThanOrEqual(8);
    expect(new Set(mine.map((l) => l.heading)).size).toBe(3);
    expect(mine.some((l) => l.type === 'insurance' && l.locations.includes('austin'))).toBe(true);
    expect(mine.some((l) => l.type === 'event-organizers' && l.locations.includes('mumbai'))).toBe(true);
    expect(mine.some((l) => l.type === 'secondhand-selling' && l.locations.includes('seattle'))).toBe(true);
  });

  it('seeds 3 to 5 inbox enquiries in different statuses and 2 sent enquiries (one with a reply)', () => {
    const inbox = getEnquiriesForProvider(DEMO_PROVIDER_ID);
    expect(inbox.length).toBeGreaterThanOrEqual(3);
    expect(inbox.length).toBeLessThanOrEqual(5);
    expect(new Set(inbox.map((e) => e.status)).size).toBeGreaterThanOrEqual(2);
    const sent = getEnquiriesSentBy(DEMO_SEARCHER_ID);
    expect(sent).toHaveLength(2);
    expect(sent.filter((e) => e.reply).length).toBe(1);
  });

  it('finds the demo provider Insurance in Austin listing with the demo-script search', () => {
    const r = searchListings(getListings(), { ...DEFAULT_FILTERS, heading: 'lead-generation', type: 'insurance', city: 'austin' });
    expect(r.some((l) => l.ownerId === DEMO_PROVIDER_ID && l.locations.includes('austin'))).toBe(true);
  });
});

describe('listings', () => {
  it('creates, edits, pauses, resumes and deletes a listing', () => {
    const l = createListing(sample, DEMO_PROVIDER_ID);
    expect(getListing(l.id)?.status).toBe('active');
    expect(getListingsByOwner(DEMO_PROVIDER_ID)[0].id).toBe(l.id);

    updateListing(l.id, { companyName: 'Renamed Co' });
    expect(getListing(l.id)?.companyName).toBe('Renamed Co');

    setListingStatus(l.id, 'paused');
    expect(getListing(l.id)?.status).toBe('paused');
    setListingStatus(l.id, 'active');
    expect(getListing(l.id)?.status).toBe('active');

    deleteListing(l.id);
    expect(getListing(l.id)).toBeUndefined();
  });

  it('replaces the state object on every change (so the UI can detect it)', () => {
    const before = getState();
    createListing(sample, DEMO_PROVIDER_ID);
    expect(getState()).not.toBe(before);
  });
});

describe('enquiries', () => {
  const base = {
    senderId: DEMO_SEARCHER_ID, name: 'Riya Sharma', company: 'Sharma Interiors', email: 'r@example.com',
    phone: '', need: 'Need help', budget: '', timeline: '',
  };

  it('goes only to the provider that owns the listing', () => {
    const insurance = getListingsByOwner(DEMO_PROVIDER_ID).find((l) => l.type === 'insurance')!;
    const e = createEnquiry({ ...base, listingId: insurance.id })!;
    expect(getEnquiriesForProvider(DEMO_PROVIDER_ID)[0].id).toBe(e.id);
    expect(getEnquiriesForProvider('seed-owner').some((x) => x.id === e.id)).toBe(false);
    expect(getEnquiriesSentBy(DEMO_SEARCHER_ID)[0].id).toBe(e.id);
  });

  it('goes to a different owner when the listing belongs to someone else', () => {
    const other = getListings().find((l) => l.ownerId === 'seed-owner')!;
    const e = createEnquiry({ ...base, listingId: other.id })!;
    expect(getEnquiriesForProvider(DEMO_PROVIDER_ID).some((x) => x.id === e.id)).toBe(false);
    expect(getEnquiriesForProvider('seed-owner').some((x) => x.id === e.id)).toBe(true);
  });

  it('refuses an enquiry for a listing that does not exist', () => {
    expect(createEnquiry({ ...base, listingId: 'nope' })).toBeUndefined();
  });

  it('flows status and reply back to the sender', () => {
    const insurance = getListingsByOwner(DEMO_PROVIDER_ID).find((l) => l.type === 'insurance')!;
    const e = createEnquiry({ ...base, listingId: insurance.id })!;
    expect(e.status).toBe('New');
    expect(e.reply).toBe('');
    setEnquiryStatus(e.id, 'Closed');
    saveReply(e.id, '  Happy to help.  ');
    const sent = getEnquiriesSentBy(DEMO_SEARCHER_ID).find((x) => x.id === e.id)!;
    expect(sent.reply).toBe('Happy to help.');
    expect(sent.status).toBe('Closed');
    expect(sent.repliedAt).not.toBeNull();
  });

  it('marks a New enquiry as Contacted when a reply is saved', () => {
    const l = getListingsByOwner(DEMO_PROVIDER_ID)[0];
    const e = createEnquiry({ ...base, listingId: l.id })!;
    saveReply(e.id, 'Hello');
    expect(getEnquiriesForProvider(DEMO_PROVIDER_ID).find((x) => x.id === e.id)!.status).toBe('Contacted');
  });

  it('lists newest first', () => {
    const l = getListingsByOwner(DEMO_PROVIDER_ID)[0];
    const e = createEnquiry({ ...base, listingId: l.id })!;
    expect(getEnquiriesForProvider(DEMO_PROVIDER_ID)[0].id).toBe(e.id);
  });
});

describe('reset and session', () => {
  it('restores the seed data', () => {
    const count = getListings().length;
    createListing(sample, DEMO_PROVIDER_ID);
    deleteListing(getListings().find((l) => l.ownerId === 'seed-owner')!.id);
    resetDemoData();
    expect(getListings().length).toBe(count);
    expect(getListings().some((l) => l.companyName === 'Test Co')).toBe(false);
  });

  it('keeps the session role until it is changed', () => {
    setSession('provider');
    expect(getSession()).toBe('provider');
    setSession(null);
    expect(getSession()).toBeNull();
  });
});
