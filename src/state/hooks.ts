import { useSyncExternalStore } from 'react';
import { getSession, getState, subscribe } from '../data/store';

export function useData() {
  return useSyncExternalStore(subscribe, getState);
}

export function useSession() {
  return useSyncExternalStore(subscribe, getSession);
}
