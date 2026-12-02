import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Avatar, EmptyState, HeadingBadge, Notice, PageTitle, StatusBadge } from '../components/ui';
import { cityName } from '../data/cities';
import { DEMO_PROVIDER } from '../data/people';
import { deleteListing, setListingStatus } from '../data/store';
import { useData } from '../state/hooks';

export default function MyListings() {
  const { listings } = useData();
  const location = useLocation();
  const flash = (location.state as { saved?: string } | null)?.saved;
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const mine = listings
    .filter((l) => l.ownerId === DEMO_PROVIDER.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <div>
      <PageTitle title="My listings" actions={<Link to="/provider/listings/new" className="btn-primary">New listing</Link>}>
        Active listings can be found by searching businesses. Paused listings are hidden.
      </PageTitle>
      {flash && <Notice>{flash}</Notice>}
      {message && <Notice>{message}</Notice>}

      {mine.length === 0 ? (
        <EmptyState title="You have no listings" action={<Link to="/provider/listings/new" className="btn-primary">Create your first listing</Link>}>
          A listing describes a service you offer, where you offer it and how you charge.
        </EmptyState>
      ) : (
        <ul className="space-y-4">
          {mine.map((l) => (
            <li key={l.id} className="card">
              <div className="flex flex-wrap items-start gap-4">
                <Avatar name={l.companyName} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold">
                      <Link to={`/provider/${l.id}`} className="hover:text-accent-700 hover:underline">{l.companyName}</Link>
                    </h2>
                    <StatusBadge label={l.status === 'active' ? 'Active' : 'Paused'} />
                  </div>
                  <div className="mt-1"><HeadingBadge headingId={l.heading} typeId={l.type} /></div>
                  <p className="mt-2 text-sm text-slate-700">
                    {l.locations.map(cityName).join(', ') || 'No fixed city'}{l.remote && ' · Also works remotely'} · {l.pricing}
                  </p>
                </div>
              </div>

              {confirmId === l.id ? (
                <div role="alertdialog" aria-label={`Delete ${l.companyName}`} className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-3">
                  <p className="text-sm font-medium text-red-900">Delete this listing for good?</p>
                  <button type="button" className="btn-danger" onClick={() => { deleteListing(l.id); setConfirmId(null); setMessage(`Deleted “${l.companyName}”.`); }}>
                    Yes, delete
                  </button>
                  <button type="button" className="btn-secondary" onClick={() => setConfirmId(null)}>Cancel</button>
                </div>
              ) : (
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link to={`/provider/listings/${l.id}/edit`} className="btn-secondary">Edit</Link>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setListingStatus(l.id, l.status === 'active' ? 'paused' : 'active');
                      setMessage(`${l.status === 'active' ? 'Paused' : 'Resumed'} “${l.companyName}”.`);
                    }}
                  >
                    {l.status === 'active' ? 'Pause' : 'Resume'}
                  </button>
                  <button type="button" className="btn-danger" onClick={() => setConfirmId(l.id)}>Delete</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
