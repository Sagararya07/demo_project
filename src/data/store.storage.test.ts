import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DATA_VERSION, STORAGE_KEY } from '../config';

function fakeStorage(opts: { broken?: boolean } = {}) {
  const map = new Map<string, string>();
  return {
    map,
    getItem: (k: string) => {
      if (opts.broken) throw new Error('blocked');
      return map.get(k) ?? null;
    },
    setItem: (k: string, v: string) => {
      if (opts.broken) throw new Error('blocked');
      map.set(k, v);
    },
    removeItem: (k: string) => {
      if (opts.broken) throw new Error('blocked');
      map.delete(k);
    },
  };
}

beforeEach(() => vi.resetModules());
afterEach(() => vi.unstubAllGlobals());

describe('storage', () => {
  it('saves changes and loads them again on the next start', async () => {
    const ls = fakeStorage();
    vi.stubGlobal('localStorage', ls);
    const a = await import('./store');
    const first = a.getListings().find((l) => l.ownerId === 'seed-owner')!;
    a.deleteListing(first.id);
    expect(JSON.parse(ls.map.get(STORAGE_KEY)!).listings.some((l: { id: string }) => l.id === first.id)).toBe(false);

    vi.resetModules();
    const b = await import('./store');
    expect(b.getListing(first.id)).toBeUndefined();
    b.resetDemoData();
    expect(b.getListing(first.id)).toBeDefined();
  });

  it('replaces saved data when the version key changes', async () => {
    const ls = fakeStorage();
    ls.map.set(STORAGE_KEY, JSON.stringify({ version: 'old', listings: [], enquiries: [] }));
    vi.stubGlobal('localStorage', ls);
    const s = await import('./store');
    expect(s.getListings().length).toBeGreaterThanOrEqual(56);
    expect(JSON.parse(ls.map.get(STORAGE_KEY)!).version).toBe(DATA_VERSION);
  });

  it('recovers from corrupted saved data', async () => {
    const ls = fakeStorage();
    ls.map.set(STORAGE_KEY, '{not json');
    vi.stubGlobal('localStorage', ls);
    const s = await import('./store');
    expect(s.getListings().length).toBeGreaterThanOrEqual(56);
  });

  it('keeps working in memory when storage is blocked', async () => {
    vi.stubGlobal('localStorage', fakeStorage({ broken: true }));
    const s = await import('./store');
    const before = s.getListings().length;
    s.deleteListing(s.getListings()[0].id);
    expect(s.getListings().length).toBe(before - 1);
    s.setSession('searcher');
    expect(s.getSession()).toBe('searcher');
  });

  it('keeps working in memory when there is no storage at all', async () => {
    vi.stubGlobal('localStorage', undefined);
    const s = await import('./store');
    s.resetDemoData();
    expect(s.getListings().length).toBeGreaterThanOrEqual(56);
  });
});
