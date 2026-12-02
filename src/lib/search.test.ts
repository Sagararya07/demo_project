import { describe, expect, it } from 'vitest';
import { DEFAULT_FILTERS, filtersToParams, paramsToFilters, searchListings, servesCity, tokenize } from './search';
import { SEED_LISTINGS } from '../data/listings';
import { typesForHeading } from '../data/taxonomy';
import type { Listing } from '../types';

const f = (over: Partial<typeof DEFAULT_FILTERS>) => ({ ...DEFAULT_FILTERS, ...over });
const all = SEED_LISTINGS;

function mk(over: Partial<Listing>): Listing {
  return { ...SEED_LISTINGS[0], ...over };
}

describe('search by heading and type', () => {
  it('returns every active listing with no filters', () => {
    expect(searchListings(all, DEFAULT_FILTERS)).toHaveLength(all.filter((l) => l.status === 'active').length);
  });

  it('filters by heading', () => {
    const r = searchListings(all, f({ heading: 'networking' }));
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((l) => l.heading === 'networking')).toBe(true);
  });

  it('filters by type', () => {
    const r = searchListings(all, f({ heading: 'lead-generation', type: 'insurance' }));
    expect(r.length).toBeGreaterThanOrEqual(5);
    expect(r.every((l) => l.type === 'insurance')).toBe(true);
  });

  it('returns nothing when the type does not belong to the heading', () => {
    expect(searchListings(all, f({ heading: 'networking', type: 'insurance' }))).toHaveLength(0);
  });

  it('knows which types belong to each heading', () => {
    expect(typesForHeading('reselling').map((t) => t.id)).toContain('no-stock-selling');
    expect(typesForHeading('')).toEqual([]);
  });
});

describe('search by location', () => {
  it('keeps listings that serve the city', () => {
    const r = searchListings(all, f({ city: 'austin', type: 'insurance' }));
    expect(r.some((l) => l.locations.includes('austin'))).toBe(true);
    expect(r.every((l) => l.locations.includes('austin') || l.remote)).toBe(true);
  });

  it('drops listings that neither serve the city nor work remotely', () => {
    const r = searchListings(all, f({ city: 'austin' }));
    expect(r.some((l) => !l.locations.includes('austin') && !l.remote)).toBe(false);
  });

  it('includes remote listings for any city', () => {
    const remote = mk({ id: 'r', locations: ['chicago'], remote: true });
    expect(searchListings([remote], f({ city: 'pune' }))).toHaveLength(1);
  });

  it('servesCity is false for Anywhere', () => {
    expect(servesCity(all[0], '')).toBe(false);
    expect(servesCity(all[0], all[0].locations[0])).toBe(true);
  });

  it('ranks listings that serve the city above remote-only ones in Best match', () => {
    const direct = mk({ id: 'd', locations: ['pune'], remote: false, createdAt: '2020-01-01T00:00:00.000Z' });
    const remote = mk({ id: 'm', locations: ['chicago'], remote: true, createdAt: '2026-01-01T00:00:00.000Z' });
    expect(searchListings([remote, direct], f({ city: 'pune' })).map((l) => l.id)).toEqual(['d', 'm']);
  });
});

describe('search by text', () => {
  it('finds listings by words in name, services or description', () => {
    const r = searchListings(all, f({ text: 'roof' }));
    expect(r.length).toBeGreaterThan(0);
    expect(r[0].companyName).toBe('Roofline Request Co');
  });

  it('ignores case and punctuation', () => {
    expect(searchListings(all, f({ text: 'ROOF, repair!' })).length).toBeGreaterThan(0);
  });

  it('needs every word to match', () => {
    expect(searchListings(all, f({ text: 'roof zebra' }))).toHaveLength(0);
  });

  it('ignores filler words like "I need"', () => {
    expect(tokenize('I need a roof')).toEqual(['roof']);
    expect(searchListings(all, f({ text: 'I need roof' })).length).toBeGreaterThan(0);
  });

  it('ranks name matches above description-only matches', () => {
    const a = mk({ id: 'a', companyName: 'Zeta', shortDescription: 'we do widgets', fullDescription: '', services: [] });
    const b = mk({ id: 'b', companyName: 'Widgets Inc', shortDescription: 'we do other things', fullDescription: '', services: [] });
    expect(searchListings([a, b], f({ text: 'widgets' })).map((l) => l.id)).toEqual(['b', 'a']);
  });

  it('combines text with heading, type and city', () => {
    const r = searchListings(all, f({ heading: 'lead-generation', type: 'home-improvement', city: 'mumbai', text: 'painting' }));
    expect(r.map((l) => l.companyName)).toEqual(['Gharsetu Renovation Leads']);
  });
});

describe('paused listings', () => {
  it('never appear in search', () => {
    const paused = mk({ id: 'p', status: 'paused' });
    expect(searchListings([paused], DEFAULT_FILTERS)).toHaveLength(0);
    // the seeded paused Education listing from the demo provider
    const names = searchListings(all, f({ type: 'education' })).map((l) => l.id);
    expect(names).not.toContain('l-brooks-education');
  });
});

describe('sorting', () => {
  it('A to Z orders by name', () => {
    const r = searchListings(all, f({ sort: 'az' })).map((l) => l.companyName);
    expect(r).toEqual([...r].sort((a, b) => a.localeCompare(b)));
  });

  it('Newest puts the most recent first', () => {
    const r = searchListings(all, f({ sort: 'newest' }));
    for (let i = 1; i < r.length; i++) expect(r[i - 1].createdAt >= r[i].createdAt).toBe(true);
  });
});

describe('URL params', () => {
  it('round-trips filters', () => {
    const filters = f({ heading: 'reselling', type: 'no-stock-selling', text: 'start a shop', city: 'pune', sort: 'az' });
    expect(paramsToFilters(filtersToParams(filters))).toEqual(filters);
  });

  it('leaves defaults out of the URL and handles junk sort values', () => {
    expect(filtersToParams(DEFAULT_FILTERS).toString()).toBe('');
    expect(paramsToFilters(new URLSearchParams('sort=nonsense')).sort).toBe('best');
  });
});
