import { useRef, useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { BackLink, Field, fieldProps } from '../components/ui';
import { DEMO_SEARCHER } from '../data/people';
import { BUDGET_OPTIONS, TIMELINE_OPTIONS } from '../data/taxonomy';
import { createEnquiry } from '../data/store';
import { isEmail } from '../lib/format';
import { useData } from '../state/hooks';
import NotFound from './NotFound';

type Errors = Partial<Record<'name' | 'company' | 'email' | 'need', string>>;

export default function EnquireForm() {
  const { listingId } = useParams();
  const { listings } = useData();
  const navigate = useNavigate();
  const listing = listings.find((l) => l.id === listingId);
  const formRef = useRef<HTMLFormElement>(null);

  const [name, setName] = useState(DEMO_SEARCHER.name);
  const [company, setCompany] = useState(DEMO_SEARCHER.company);
  const [email, setEmail] = useState(DEMO_SEARCHER.email);
  const [phone, setPhone] = useState('');
  const [need, setNeed] = useState('');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [errors, setErrors] = useState<Errors>({});

  if (!listing) return <NotFound />;

  function validate(): Errors {
    const e: Errors = {};
    if (!name.trim()) e.name = 'Please enter your name.';
    if (!company.trim()) e.company = 'Please enter your company.';
    if (!email.trim()) e.email = 'Please enter your email.';
    else if (!isEmail(email)) e.email = 'Please enter a valid email, like name@example.com.';
    if (!need.trim()) e.need = 'Please tell the company what you need.';
    return e;
  }

  function submit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const firstBad = (['name', 'company', 'email', 'need'] as const).find((k) => e[k]);
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`#enq-${firstBad}`)?.focus();
      return;
    }
    const created = createEnquiry({
      listingId: listing!.id,
      senderId: DEMO_SEARCHER.id,
      name: name.trim(), company: company.trim(), email: email.trim(), phone: phone.trim(),
      need: need.trim(), budget, timeline,
    });
    navigate('/enquiries', { state: { sentTo: listing!.companyName, id: created?.id } });
  }

  return (
    <div className="max-w-2xl">
      <BackLink to={`/provider/${listing.id}`}>Back to {listing.companyName}</BackLink>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Send an enquiry</h1>
      <p className="mt-1 text-slate-700">To <strong>{listing.companyName}</strong>. Nothing is really sent. This is a demo.</p>

      <form ref={formRef} onSubmit={submit} noValidate className="card mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="enq-name" label="Your name" error={errors.name}>
            <input {...fieldProps('enq-name', errors.name)} className="input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </Field>
          <Field id="enq-company" label="Your company" error={errors.company}>
            <input {...fieldProps('enq-company', errors.company)} className="input" value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" />
          </Field>
          <Field id="enq-email" label="Email" error={errors.email}>
            <input {...fieldProps('enq-email', errors.email)} type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          </Field>
          <Field id="enq-phone" label="Phone" optional>
            <input id="enq-phone" type="tel" className="input" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
          </Field>
        </div>
        <Field id="enq-need" label="What do you need?" error={errors.need} hint="A few sentences are enough. Say what you want and where.">
          <textarea {...fieldProps('enq-need', errors.need, true)} rows={5} className="input" value={need} onChange={(e) => setNeed(e.target.value)} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="enq-budget" label="Budget range" optional>
            <select id="enq-budget" className="input" value={budget} onChange={(e) => setBudget(e.target.value)}>
              <option value="">Prefer not to say</option>
              {BUDGET_OPTIONS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
          <Field id="enq-timeline" label="Timeline" optional>
            <select id="enq-timeline" className="input" value={timeline} onChange={(e) => setTimeline(e.target.value)}>
              <option value="">Prefer not to say</option>
              {TIMELINE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="submit" className="btn-primary">Send enquiry</button>
          <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
