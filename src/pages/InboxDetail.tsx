import { useState, type FormEvent } from 'react';
import { useParams } from 'react-router-dom';
import { BackLink, Field, StatusBadge } from '../components/ui';
import { DEMO_PROVIDER } from '../data/people';
import { saveReply, setEnquiryStatus } from '../data/store';
import { formatDate } from '../lib/format';
import { useData } from '../state/hooks';
import type { ProviderEnquiryStatus } from '../types';
import NotFound from './NotFound';

const STATUSES: ProviderEnquiryStatus[] = ['New', 'Contacted', 'Closed'];

export default function InboxDetail() {
  const { id } = useParams();
  const { enquiries } = useData();
  const e = enquiries.find((x) => x.id === id && x.providerOwnerId === DEMO_PROVIDER.id);
  if (!e) return <NotFound />;
  return <Detail key={e.id} enquiryId={e.id} />;
}

function Detail({ enquiryId }: { enquiryId: string }) {
  const { enquiries } = useData();
  const e = enquiries.find((x) => x.id === enquiryId)!;
  const [reply, setReply] = useState(e.reply);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  function submit(ev: FormEvent) {
    ev.preventDefault();
    if (!reply.trim()) {
      setError('Please type a reply first.');
      return;
    }
    setError('');
    saveReply(e.id, reply);
    setMsg('Reply saved. The business will see it in My enquiries.');
  }

  const rows: [string, string][] = [
    ['Name', e.name], ['Company', e.company], ['Email', e.email], ['Phone', e.phone || 'Not given'],
    ['Budget range', e.budget || 'Not given'], ['Timeline', e.timeline || 'Not given'],
  ];

  return (
    <div className="max-w-3xl">
      <BackLink to="/provider/enquiries">Back to enquiries</BackLink>
      <div className="card">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-2xl font-bold tracking-tight">{e.name} from {e.company}</h1>
          <StatusBadge label={e.status} />
        </div>
        <p className="mt-1 text-sm text-slate-600">For {e.providerName} · {formatDate(e.createdAt)}</p>

        <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-600">What they need</h2>
        <p className="mt-1 whitespace-pre-wrap text-slate-900">{e.need}</p>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {rows.map(([k, v]) => (
            <div key={k}><dt className="text-sm font-semibold text-slate-600">{k}</dt><dd className="text-slate-900">{v}</dd></div>
          ))}
        </dl>

        <div className="mt-8 grid gap-6 border-t border-slate-200 pt-6">
          <Field id="status" label="Status">
            <select id="status" className="input sm:max-w-xs" value={e.status} onChange={(ev) => { setEnquiryStatus(e.id, ev.target.value as ProviderEnquiryStatus); setMsg(`Status changed to ${ev.target.value}.`); }}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Field>

          <form onSubmit={submit} noValidate>
            <Field id="reply" label="Your reply" error={error} hint="Keep it short. This is shown to the business in My enquiries.">
              <textarea
                id="reply" rows={4} className="input" value={reply}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? 'reply-error' : 'reply-hint'}
                onChange={(ev) => setReply(ev.target.value)}
              />
            </Field>
            <button type="submit" className="btn-primary mt-3">Save reply</button>
          </form>
          <p role="status" aria-live="polite" className="min-h-[1.25rem] text-sm font-medium text-emerald-800">{msg}</p>
        </div>
      </div>
    </div>
  );
}
