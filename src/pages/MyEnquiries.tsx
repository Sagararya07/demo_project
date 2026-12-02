import { Link, useLocation } from 'react-router-dom';
import { EmptyState, Notice, PageTitle, StatusBadge } from '../components/ui';
import { DEMO_SEARCHER } from '../data/people';
import { formatDate } from '../lib/format';
import { useData } from '../state/hooks';

export default function MyEnquiries() {
  const { enquiries } = useData();
  const location = useLocation();
  const flash = location.state as { sentTo?: string } | null;
  const mine = enquiries
    .filter((e) => e.senderId === DEMO_SEARCHER.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <div className="max-w-3xl">
      <PageTitle title="My enquiries">The enquiries your business has sent, and any replies.</PageTitle>
      {flash?.sentTo && <Notice>Your enquiry to {flash.sentTo} has been sent. It shows below as “Sent”.</Notice>}
      {mine.length === 0 ? (
        <EmptyState title="You have not sent any enquiries yet" action={<Link to="/search" className="btn-primary">Find a solution</Link>}>
          Search for a company and use “Send enquiry” on its page.
        </EmptyState>
      ) : (
        <ul className="space-y-4">
          {mine.map((e) => (
            <li key={e.id} className="card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold">
                  <Link to={`/enquiries/${e.id}`} className="hover:text-accent-700 hover:underline">{e.providerName}</Link>
                </h2>
                <StatusBadge label={e.reply ? 'Provider replied' : 'Sent'} />
              </div>
              <p className="mt-1 text-sm text-slate-600">Sent on {formatDate(e.createdAt)}</p>
              <p className="mt-3 line-clamp-2 text-slate-800">{e.need}</p>
              {e.reply && (
                <blockquote className="mt-3 rounded-lg border-l-4 border-emerald-500 bg-emerald-50 p-3 text-sm text-slate-900">
                  <span className="mb-1 block font-semibold">Reply from {e.providerName}</span>
                  {e.reply}
                </blockquote>
              )}
              <p className="mt-3"><Link to={`/enquiries/${e.id}`} className="text-sm font-medium text-accent-700 hover:underline">See full enquiry</Link></p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
