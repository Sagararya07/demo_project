import { Link, useParams } from 'react-router-dom';
import { Avatar, BackLink, HeadingBadge, Notice } from '../components/ui';
import { cityName } from '../data/cities';
import { DEMO_PROVIDER_ID } from '../data/listings';
import { useData, useSession } from '../state/hooks';
import NotFound from './NotFound';

export default function ProviderPage() {
  const { id } = useParams();
  const { listings } = useData();
  const role = useSession();
  const l = listings.find((x) => x.id === id);
  if (!l) return <NotFound />;

  const isMine = l.ownerId === DEMO_PROVIDER_ID;
  const back = role === 'provider' ? '/provider/listings' : '/search';

  return (
    <div className="max-w-4xl">
      <BackLink to={back}>{role === 'provider' ? 'Back to my listings' : 'Back to search'}</BackLink>
      {l.status === 'paused' && <Notice tone="info">This listing is paused. It does not show up in search.</Notice>}

      <div className="card">
        <div className="flex flex-wrap items-start gap-4">
          <Avatar name={l.companyName} size="lg" />
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{l.companyName}</h1>
            <div className="mt-1"><HeadingBadge headingId={l.heading} typeId={l.type} /></div>
          </div>
          {role === 'searcher' && (
            <Link to={`/enquire/${l.id}`} className="btn-primary">Send enquiry</Link>
          )}
          {role === 'provider' && isMine && (
            <Link to={`/provider/listings/${l.id}/edit`} className="btn-secondary">Edit listing</Link>
          )}
        </div>

        <p className="mt-5 text-lg text-slate-800">{l.shortDescription}</p>
        <p className="mt-3 text-slate-800">{l.fullDescription}</p>

        <dl className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-slate-600">Services offered</dt>
            <dd className="mt-2"><ul className="flex flex-wrap gap-1.5">{l.services.map((s) => <li key={s} className="chip">{s}</li>)}</ul></dd>
          </div>
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-slate-600">Locations served</dt>
            <dd className="mt-2 text-slate-800">
              {l.locations.length ? l.locations.map(cityName).join(', ') : 'No fixed city'}
              {l.remote && <span className="mt-1 block font-medium">Also works remotely</span>}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-slate-600">How it charges</dt>
            <dd className="mt-2 text-slate-800">{l.pricing}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-slate-600">Contact</dt>
            <dd className="mt-2 text-slate-800">
              <span className="block font-medium">{l.contactPerson}</span>
              <span className="block">{l.email}</span>
              <span className="block">{l.phone}</span>
              {l.website && <span className="block">{l.website}</span>}
              <span className="mt-1 block text-xs text-slate-600">Sample contact details, not real.</span>
            </dd>
          </div>
        </dl>

        {role === 'searcher' && (
          <div className="mt-8 border-t border-slate-200 pt-5">
            <Link to={`/enquire/${l.id}`} className="btn-primary">Send enquiry</Link>
          </div>
        )}
      </div>
    </div>
  );
}
