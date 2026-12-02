import type { DataState } from '../types';
import { DATA_VERSION } from '../config';
import { SEED_LISTINGS, SEED_REFERENCE_TIME } from './listings';
import { SEED_ENQUIRIES } from './enquiries';

/**
 * Builds a fresh copy of the seed data.
 * Seed dates are shifted so the newest seed item always looks like it happened
 * a day or two ago, whatever the presenter's computer clock says. That keeps
 * "Newest" sorting and "newest enquiry on top" working for new items.
 */
export function makeSeedState(now: number = Date.now()): DataState {
  const shift = now - SEED_REFERENCE_TIME;
  const move = (iso: string) => new Date(new Date(iso).getTime() + shift).toISOString();
  const state = JSON.parse(
    JSON.stringify({ version: DATA_VERSION, listings: SEED_LISTINGS, enquiries: SEED_ENQUIRIES }),
  ) as DataState;
  for (const l of state.listings) l.createdAt = move(l.createdAt);
  for (const e of state.enquiries) {
    e.createdAt = move(e.createdAt);
    if (e.repliedAt) e.repliedAt = move(e.repliedAt);
  }
  return state;
}
