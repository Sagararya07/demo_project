import type { City } from '../types';

export const CITIES: City[] = [
  { id: 'austin', name: 'Austin', country: 'United States' },
  { id: 'seattle', name: 'Seattle', country: 'United States' },
  { id: 'boston', name: 'Boston', country: 'United States' },
  { id: 'denver', name: 'Denver', country: 'United States' },
  { id: 'chicago', name: 'Chicago', country: 'United States' },
  { id: 'san-francisco', name: 'San Francisco', country: 'United States' },
  { id: 'mumbai', name: 'Mumbai', country: 'India' },
  { id: 'bengaluru', name: 'Bengaluru', country: 'India' },
  { id: 'delhi', name: 'Delhi', country: 'India' },
  { id: 'hyderabad', name: 'Hyderabad', country: 'India' },
  { id: 'pune', name: 'Pune', country: 'India' },
  { id: 'chennai', name: 'Chennai', country: 'India' },
];

export function cityName(id: string): string {
  return CITIES.find((c) => c.id === id)?.name ?? id;
}
