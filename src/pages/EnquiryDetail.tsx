import { Link, useParams } from 'react-router-dom';
import { BackLink, StatusBadge } from '../components/ui';
import { DEMO_SEARCHER } from '../data/people';
import { formatDate } from '../lib/format';
import { useData } from '../state/hooks';
import NotFound from './NotFound';

export default function EnquiryDetail() {
  const { id } = useParams();
  const { enquiries, listings } = useData();
  const e = enquiries.find((x) => x.id === id && x.senderId === DEMO_SEARCHER.id);
  if (!e) return <NotFound />;
  const listingStillThere = listings.some((l) => l.id === e.listingId);

  const rows: [string, string][] = [
    ['Your name', e.name], ['Your company', e.company], ['Email', e.email],
    ['Phone', e.phone || 'Not given'], ['Budget range', e.budget || 'Not given'], ['Timeline', e.timeline || 'Not given'],
  ];

  return (
    <div className="max-w-3xl">
      <BackLink to="/enquiries">Back to my enquiries</BackLink>
      <div className="card">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-2xl font-bold tracking-tight">Enquiry to {e.providerName}</h1>
          <StatusBadge label={e.reply ? 'Provider replied' : 'Sent'} />
        </div>
        <p className="mt-1 text-sm text-slate-600">Sent on {formatDate(e.createdAt)}</p>

        <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-600">What you asked for</h2>
        <p className="mt-1 whitespace-pre-wrap text-slate-900">{e.need}</p>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {rows.map(([k, v]) => (
            <div key={k}><dt className="text-sm font-semibold text-slate-600">{k}</dt><dd className="text-slate-900">{v}</dd></div>
          ))}
        </dl>

        <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide text-slate-600">Reply</h2>
        {e.reply ? (
          <blockquote className="mt-2 rounded-lg border-l-4 border-emerald-500 bg-emerald-50 p-4 text-slate-900">
            {e.reply}
            {e.repliedAt && <span className="mt-2 block text-sm text-slate-700">Replied on {formatDate(e.repliedAt)}</span>}
          </blockquote>
        ) : (
          <p className="mt-1 text-slate-700">No reply yet.</p>
        )}

        {listingStillThere && (
          <p className="mt-6"><Link to={`/provider/${e.listingId}`} className="btn-secondary">View the company</Link></p>
        )}
      </div>
    </div>
  );
}
