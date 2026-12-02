import type { HeadingId } from '../types';

export interface TypeDef { id: string; name: string }
export interface HeadingDef {
  id: HeadingId;
  name: string;
  tagline: string;
  icon: string; // short text mark shown with the label (so colour is never the only cue)
  // Tailwind classes, kept as full strings so Tailwind can see them
  badge: string;
  stripe: string;
  types: TypeDef[];
}

export const HEADINGS: HeadingDef[] = [
  {
    id: 'lead-generation',
    name: 'Lead generation',
    tagline: 'Find companies that bring you new customers and enquiries.',
    icon: '◎',
    badge: 'bg-sky-50 text-sky-900 border-sky-200',
    stripe: 'border-t-sky-600',
    types: [
      { id: 'real-estate', name: 'Real estate' },
      { id: 'insurance', name: 'Insurance' },
      { id: 'healthcare', name: 'Healthcare' },
      { id: 'education', name: 'Education' },
      { id: 'b2b', name: 'B2B' },
      { id: 'home-improvement', name: 'Home improvement' },
    ],
  },
  {
    id: 'networking',
    name: 'Networking',
    tagline: 'Meet the right people through groups, communities and events.',
    icon: '⬡',
    badge: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    stripe: 'border-t-emerald-600',
    types: [
      { id: 'membership-groups', name: 'Membership groups' },
      { id: 'communities', name: 'Communities' },
      { id: 'event-organizers', name: 'Event organizers' },
      { id: 'event-software', name: 'Event software' },
    ],
  },
  {
    id: 'reselling',
    name: 'Reselling',
    tagline: 'Start or grow a business that sells products made by others.',
    icon: '↻',
    badge: 'bg-amber-50 text-amber-900 border-amber-200',
    stripe: 'border-t-amber-600',
    types: [
      { id: 'secondhand-selling', name: 'Secondhand selling' },
      { id: 'services-for-resellers', name: 'Services for resellers' },
      { id: 'no-stock-selling', name: 'No-stock selling' },
      { id: 'software-and-services', name: 'Software and services' },
    ],
  },
];

export const ALL_TYPES: TypeDef[] = HEADINGS.flatMap((h) => h.types);

export function getHeading(id: string): HeadingDef | undefined {
  return HEADINGS.find((h) => h.id === id);
}
export function getTypeName(typeId: string): string {
  return ALL_TYPES.find((t) => t.id === typeId)?.name ?? typeId;
}
export function typesForHeading(headingId: string): TypeDef[] {
  return getHeading(headingId)?.types ?? [];
}
export function headingOfType(typeId: string): HeadingDef | undefined {
  return HEADINGS.find((h) => h.types.some((t) => t.id === typeId));
}

export const PRICING_MODELS = [
  'Pay per lead',
  'Monthly plan',
  'Commission on results',
  'One-time fee',
  'On request',
] as const;

export const BUDGET_OPTIONS = [
  'Under $1,000',
  '$1,000 to $5,000',
  '$5,000 to $20,000',
  'Over $20,000',
  'Not sure yet',
];

export const TIMELINE_OPTIONS = [
  'As soon as possible',
  'Within a month',
  'In 1 to 3 months',
  'Just exploring',
];
