import { Link } from 'react-router-dom';
import { PageTitle } from '../components/ui';
import { DEMO_PROVIDER } from '../data/people';
import { useData } from '../state/hooks';

export default function Dashboard() {
  const { listings, enquiries } = useData();
  const mine = listings.filter((l) => l.ownerId === DEMO_PROVIDER.id);
  const active = mine.filter((l) => l.status === 'active').length;
  const inbox = enquiries.filter((e) => e.providerOwnerId === DEMO_PROVIDER.id);
  const fresh = inbox.filter((e) => e.status === 'New').length;

  return (
    <div>
      <PageTitle title={`Welcome, ${DEMO_PROVIDER.name.split(' ')[0]}`}>
        Manage the services {DEMO_PROVIDER.company} offers and answer the enquiries that arrive.
      </PageTitle>

      <div className="grid gap-5 sm:grid-cols-2">
        <section className="card" aria-labelledby="d-listings">
          <h2 id="d-listings" className="text-sm font-semibold uppercase tracking-wide text-slate-600">Active listings</h2>
          <p className="mt-2 text-4xl font-bold" data-testid="active-count">{active}</p>
          <p className="mt-1 text-sm text-slate-700">{mine.length} listings in total, {mine.length - active} paused.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to="/provider/listings" className="btn-secondary">My listings</Link>
            <Link to="/provider/listings/new" className="btn-primary">New listing</Link>
          </div>
        </section>
        <section className="card" aria-labelledby="d-enq">
          <h2 id="d-enq" className="text-sm font-semibold uppercase tracking-wide text-slate-600">New enquiries</h2>
          <p className="mt-2 text-4xl font-bold" data-testid="new-count">{fresh}</p>
          <p className="mt-1 text-sm text-slate-700">{inbox.length} enquiries in total.</p>
          <div className="mt-4">
            <Link to="/provider/enquiries" className="btn-primary">Open enquiries</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
