import { useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { BackLink, Field, fieldProps } from '../components/ui';
import { CITIES } from '../data/cities';
import { DEMO_PROVIDER } from '../data/people';
import { createListing, updateListing } from '../data/store';
import { HEADINGS, PRICING_MODELS, typesForHeading } from '../data/taxonomy';
import { isEmail } from '../lib/format';
import { useData } from '../state/hooks';
import type { HeadingId, PricingModel } from '../types';
import NotFound from './NotFound';

const SHORT_MAX = 160;
type Key = 'company' | 'heading' | 'type' | 'short' | 'full' | 'services' | 'locations' | 'contact' | 'email';
type Errors = Partial<Record<Key, string>>;

export default function ListingForm() {
  const { id } = useParams();
  const { listings } = useData();
  const navigate = useNavigate();
  const existing = id ? listings.find((l) => l.id === id && l.ownerId === DEMO_PROVIDER.id) : undefined;
  if (id && !existing) return <NotFound />;
  return <Form key={existing?.id ?? 'new'} existingId={existing?.id} navigate={navigate} />;
}

function Form({ existingId, navigate }: { existingId?: string; navigate: ReturnType<typeof useNavigate> }) {
  const { listings } = useData();
  const existing = existingId ? listings.find((l) => l.id === existingId) : undefined;
  const formRef = useRef<HTMLFormElement>(null);

  const [company, setCompany] = useState(existing?.companyName ?? DEMO_PROVIDER.company);
  const [heading, setHeading] = useState<string>(existing?.heading ?? '');
  const [type, setType] = useState(existing?.type ?? '');
  const [short, setShort] = useState(existing?.shortDescription ?? '');
  const [full, setFull] = useState(existing?.fullDescription ?? '');
  const [services, setServices] = useState<string[]>(existing?.services ?? []);
  const [serviceDraft, setServiceDraft] = useState('');
  const [locations, setLocations] = useState<string[]>(existing?.locations ?? []);
  const [remote, setRemote] = useState(existing?.remote ?? false);
  const [pricing, setPricing] = useState<PricingModel>(existing?.pricing ?? 'On request');
  const [contact, setContact] = useState(existing?.contactPerson ?? DEMO_PROVIDER.name);
  const [email, setEmail] = useState(existing?.email ?? DEMO_PROVIDER.email);
  const [phone, setPhone] = useState(existing?.phone ?? DEMO_PROVIDER.phone);
  const [website, setWebsite] = useState(existing?.website ?? DEMO_PROVIDER.website);
  const [errors, setErrors] = useState<Errors>({});

  const types = typesForHeading(heading);

  function addService() {
    const v = serviceDraft.trim();
    if (!v) return;
    if (!services.some((s) => s.toLowerCase() === v.toLowerCase())) setServices([...services, v]);
    setServiceDraft('');
  }
  function onServiceKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault();
      addService();
    }
  }
  function toggleCity(cityId: string) {
    setLocations((cur) => (cur.includes(cityId) ? cur.filter((c) => c !== cityId) : [...cur, cityId]));
  }

  function validate(): Errors {
    const e: Errors = {};
    if (!company.trim()) e.company = 'Please enter the company name.';
    if (!heading) e.heading = 'Please choose a main heading.';
    if (heading && !type) e.type = 'Please choose a type.';
    if (!short.trim()) e.short = 'Please write a short description.';
    else if (short.length > SHORT_MAX) e.short = `Please keep this to ${SHORT_MAX} characters or fewer.`;
    if (!full.trim()) e.full = 'Please write a full description.';
    const pendingService = serviceDraft.trim();
    if (services.length === 0 && !pendingService) e.services = 'Please add at least one service.';
    if (locations.length === 0 && !remote) e.locations = 'Choose at least one city, or tick “Also works remotely”.';
    if (!contact.trim()) e.contact = 'Please enter a contact person.';
    if (!email.trim()) e.email = 'Please enter an email.';
    else if (!isEmail(email)) e.email = 'Please enter a valid email, like name@example.com.';
    return e;
  }

  const FOCUS: Record<Key, string> = {
    company: 'lf-company', heading: 'lf-heading', type: 'lf-type', short: 'lf-short', full: 'lf-full',
    services: 'lf-service', locations: 'lf-locations', contact: 'lf-contact', email: 'lf-email',
  };

  function submit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const order: Key[] = ['company', 'heading', 'type', 'short', 'full', 'services', 'locations', 'contact', 'email'];
    const bad = order.find((k) => e[k]);
    if (bad) {
      formRef.current?.querySelector<HTMLElement>(`#${FOCUS[bad]}`)?.focus();
      return;
    }
    // A service typed but not yet added still counts.
    const finalServices = serviceDraft.trim() && !services.includes(serviceDraft.trim()) ? [...services, serviceDraft.trim()] : services;
    const data = {
      companyName: company.trim(), heading: heading as HeadingId, type,
      shortDescription: short.trim(), fullDescription: full.trim(), services: finalServices,
      locations, remote, pricing, contactPerson: contact.trim(), email: email.trim(), phone: phone.trim(), website: website.trim(),
    };
    if (existingId) updateListing(existingId, data);
    else createListing(data, DEMO_PROVIDER.id);
    navigate('/provider/listings', { state: { saved: existingId ? `Saved changes to “${data.companyName}”.` : `“${data.companyName}” is now live. Searching businesses can find it.` } });
  }

  return (
    <div className="max-w-3xl">
      <BackLink to="/provider/listings">Back to my listings</BackLink>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{existingId ? 'Edit listing' : 'New listing'}</h1>
      <p className="mt-1 text-slate-700">Describe the service you offer. Businesses will see this when they search.</p>

      <form ref={formRef} onSubmit={submit} noValidate className="card mt-6 space-y-5">
        <Field id="lf-company" label="Company name" error={errors.company}>
          <input {...fieldProps('lf-company', errors.company)} className="input" value={company} onChange={(e) => setCompany(e.target.value)} />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="lf-heading" label="Main heading" error={errors.heading}>
            <select {...fieldProps('lf-heading', errors.heading)} className="input" value={heading} onChange={(e) => { setHeading(e.target.value); setType(''); }}>
              <option value="">Choose a heading</option>
              {HEADINGS.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
            </select>
          </Field>
          <Field id="lf-type" label="Type" error={errors.type}>
            <select {...fieldProps('lf-type', errors.type)} className="input" value={type} onChange={(e) => setType(e.target.value)} disabled={!heading}>
              <option value="">{heading ? 'Choose a type' : 'Choose a heading first'}</option>
              {types.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </Field>
        </div>

        <Field id="lf-short" label="Short description" error={errors.short}>
          <textarea {...fieldProps('lf-short', errors.short, true)} rows={2} className="input" value={short} onChange={(e) => setShort(e.target.value)} aria-describedby={errors.short ? 'lf-short-error lf-short-count' : 'lf-short-count'} />
          <p id="lf-short-count" className={`mt-1 text-sm ${short.length > SHORT_MAX ? 'font-semibold text-red-700' : 'text-slate-600'}`} aria-live="polite">
            {short.length} / {SHORT_MAX} characters
          </p>
        </Field>

        <Field id="lf-full" label="Full description" error={errors.full}>
          <textarea {...fieldProps('lf-full', errors.full)} rows={5} className="input" value={full} onChange={(e) => setFull(e.target.value)} />
        </Field>

        <Field id="lf-service" label="Services offered" error={errors.services} hint="Type a service and press Enter or choose Add.">
          <div className="flex gap-2">
            <input {...fieldProps('lf-service', errors.services, true)} className="input" value={serviceDraft} onChange={(e) => setServiceDraft(e.target.value)} onKeyDown={onServiceKey} />
            <button type="button" className="btn-secondary" onClick={addService}>Add</button>
          </div>
          {services.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-2" aria-label="Services added">
              {services.map((s) => (
                <li key={s} className="chip gap-1.5 !bg-accent-50 !text-accent-800">
                  {s}
                  <button type="button" aria-label={`Remove ${s}`} className="rounded px-1 font-bold hover:bg-accent-100" onClick={() => setServices(services.filter((x) => x !== s))}>×</button>
                </li>
              ))}
            </ul>
          )}
        </Field>

        <fieldset id="lf-locations" tabIndex={-1} aria-describedby={errors.locations ? 'lf-locations-error' : undefined}>
          <legend className="label">Locations served</legend>
          {(['United States', 'India'] as const).map((country) => (
            <div key={country} className="mb-3">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-600">{country}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {CITIES.filter((c) => c.country === country).map((c) => (
                  <label key={c.id} className="inline-flex items-center gap-2 text-sm">
                    <input type="checkbox" className="h-4 w-4 rounded border-slate-400 text-accent-600" checked={locations.includes(c.id)} onChange={() => toggleCity(c.id)} />
                    {c.name}
                  </label>
                ))}
              </div>
            </div>
          ))}
          <label className="mt-2 inline-flex items-center gap-2 text-sm font-medium">
            <input type="checkbox" className="h-4 w-4 rounded border-slate-400 text-accent-600" checked={remote} onChange={(e) => setRemote(e.target.checked)} />
            Also works remotely
          </label>
          {errors.locations && <p id="lf-locations-error" className="error-text">{errors.locations}</p>}
        </fieldset>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="lf-pricing" label="Pricing model">
            <select id="lf-pricing" className="input" value={pricing} onChange={(e) => setPricing(e.target.value as PricingModel)}>
              {PRICING_MODELS.map((p) => <option key={p}>{p}</option>)}
            </select>
          </Field>
          <Field id="lf-contact" label="Contact person" error={errors.contact}>
            <input {...fieldProps('lf-contact', errors.contact)} className="input" value={contact} onChange={(e) => setContact(e.target.value)} />
          </Field>
          <Field id="lf-email" label="Email" error={errors.email}>
            <input {...fieldProps('lf-email', errors.email)} type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
          </Field>
          <Field id="lf-phone" label="Phone" optional>
            <input id="lf-phone" type="tel" className="input" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </Field>
          <div className="sm:col-span-2">
            <Field id="lf-website" label="Website" optional>
              <input id="lf-website" className="input" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </Field>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button type="submit" className="btn-primary">{existingId ? 'Save changes' : 'Create listing'}</button>
          <button type="button" className="btn-secondary" onClick={() => navigate('/provider/listings')}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
