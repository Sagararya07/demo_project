import { Link } from 'react-router-dom';
import { cityName } from '../data/cities';
import { servesCity } from '../lib/search';
import type { Listing } from '../types';
import { Avatar, HeadingBadge } from './ui';

export function ProviderCard({ listing, city }: { listing: Listing; city: string }) {
  const serves = servesCity(listing, city);
  const remoteMatch = !!city && !serves && listing.remote;
  const tags = listing.services.slice(0, 3);
  return (
    <li className="card flex flex-col gap-3 sm:flex-row">
      <Avatar name={listing.companyName} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-semibold leading-snug">
            <Link to={`/provider/${listing.id}`} className="text-slate-900 hover:text-accent-700 hover:underline">
              {listing.companyName}
            </Link>
          </h3>
          {serves && (
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-900">
              ✓ Serves your location
            </span>
          )}
          {remoteMatch && (
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-800">
              Works remotely
            </span>
          )}
        </div>
        <div className="mt-1"><HeadingBadge headingId={listing.heading} typeId={listing.type} /></div>
        <p className="mt-2 text-slate-800">{listing.shortDescription}</p>
        <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Services">
          {tags.map((t) => <li key={t} className="chip">{t}</li>)}
        </ul>
        <p className="mt-2 text-sm text-slate-700">
          <span className="font-medium">Serves:</span> {listing.locations.map(cityName).join(', ')}
          {listing.remote && ' · Also works remotely'}
        </p>
      </div>
      <div className="sm:self-center">
        <Link to={`/provider/${listing.id}`} className="btn-secondary w-full sm:w-auto">
          View details
        </Link>
      </div>
    </li>
  );
}
