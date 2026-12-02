import type { Listing } from '../types';

export type SortKey = 'best' | 'az' | 'newest';

export interface SearchFilters {
  heading: string; // '' means all
  type: string; // '' means all
  text: string;
  city: string; // '' means anywhere
  sort: SortKey;
}

export const DEFAULT_FILTERS: SearchFilters = { heading: '', type: '', text: '', city: '', sort: 'best' };

const STOP_WORDS = new Set(['a', 'an', 'the', 'and', 'or', 'for', 'to', 'of', 'in', 'on', 'we', 'i', 'need', 'want', 'with']);

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 0 && !STOP_WORDS.has(w));
}

export function servesCity(listing: Listing, city: string): boolean {
  return city !== '' && listing.locations.includes(city);
}

/** Score how well the listing matches the words. 0 means no match when words were given. */
export function textScore(listing: Listing, words: string[]): number {
  if (words.length === 0) return 0;
  const name = listing.companyName.toLowerCase();
  const services = listing.services.join(' ').toLowerCase();
  const short = listing.shortDescription.toLowerCase();
  const full = listing.fullDescription.toLowerCase();
  let score = 0;
  for (const w of words) {
    let hit = 0;
    if (name.includes(w)) hit = Math.max(hit, 5);
    if (services.includes(w)) hit = Math.max(hit, 4);
    if (short.includes(w)) hit = Math.max(hit, 2);
    if (full.includes(w)) hit = Math.max(hit, 1);
    if (hit === 0) return 0; // every word must appear somewhere
    score += hit;
  }
  return score;
}

export function searchListings(listings: Listing[], filters: SearchFilters): Listing[] {
  const words = tokenize(filters.text);
  const scored = listings
    .filter((l) => l.status === 'active')
    .filter((l) => !filters.heading || l.heading === filters.heading)
    .filter((l) => !filters.type || l.type === filters.type)
    .filter((l) => !filters.city || servesCity(l, filters.city) || l.remote)
    .map((l) => ({ l, text: textScore(l, words) }))
    .filter((x) => words.length === 0 || x.text > 0);

  const byName = (a: Listing, b: Listing) => a.companyName.localeCompare(b.companyName);
  const byNewest = (a: Listing, b: Listing) => b.createdAt.localeCompare(a.createdAt) || byName(a, b);

  if (filters.sort === 'az') scored.sort((a, b) => byName(a.l, b.l));
  else if (filters.sort === 'newest') scored.sort((a, b) => byNewest(a.l, b.l));
  else {
    // Best match: text score, then listings that serve the city directly, then newest.
    scored.sort((a, b) => {
      if (b.text !== a.text) return b.text - a.text;
      const ca = servesCity(a.l, filters.city) ? 1 : 0;
      const cb = servesCity(b.l, filters.city) ? 1 : 0;
      if (cb !== ca) return cb - ca;
      return byNewest(a.l, b.l);
    });
  }
  return scored.map((x) => x.l);
}

export function filtersToParams(f: SearchFilters): URLSearchParams {
  const p = new URLSearchParams();
  if (f.heading) p.set('heading', f.heading);
  if (f.type) p.set('type', f.type);
  if (f.text.trim()) p.set('q', f.text);
  if (f.city) p.set('city', f.city);
  if (f.sort !== 'best') p.set('sort', f.sort);
  return p;
}

export function paramsToFilters(p: URLSearchParams): SearchFilters {
  const sort = p.get('sort');
  return {
    heading: p.get('heading') ?? '',
    type: p.get('type') ?? '',
    text: p.get('q') ?? '',
    city: p.get('city') ?? '',
    sort: sort === 'az' || sort === 'newest' ? sort : 'best',
  };
}
