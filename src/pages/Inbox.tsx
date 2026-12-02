import { Link } from 'react-router-dom';
import { EmptyState, PageTitle, StatusBadge } from '../components/ui';
import { DEMO_PROVIDER } from '../data/people';
import { formatDate } from '../lib/format';
import { useData } from '../state/hooks';

export default function Inbox() {
  const { enquiries } = useData();
  const inbox = enquiries
    .filter((e) => e.providerOwnerId === DEMO_PROVIDER.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <div className="max-w-3xl">
      <PageTitle title="Enquiries">Enquiries sent to your listings, newest first.</PageTitle>
      {inbox.length === 0 ? (
        <EmptyState title="No enquiries yet">When a business sends an enquiry to one of your listings, it will show up here.</EmptyState>
      ) : (
        <ul className="space-y-3" data-testid="inbox-list">
          {inbox.map((e) => (
            <li key={e.id} className="card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold">
                  <Link to={`/provider/enquiries/${e.id}`} className="hover:text-accent-700 hover:underline">
                    {e.name} <span className="font-normal text-slate-700">from {e.company}</span>
                  </Link>
                </h2>
                <StatusBadge label={e.status} />
              </div>
              <p className="mt-1 text-sm text-slate-600">For {e.providerName} · {formatDate(e.createdAt)}</p>
              <p className="mt-2 line-clamp-2 text-slate-800">{e.need}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
