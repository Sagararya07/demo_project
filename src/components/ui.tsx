import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { getHeading, getTypeName } from '../data/taxonomy';
import { initials } from '../lib/format';
import type { ProviderEnquiryStatus } from '../types';

export function Avatar({ name, size = 'md' }: { name: string; size?: 'md' | 'lg' }) {
  const cls = size === 'lg' ? 'h-14 w-14 text-lg' : 'h-11 w-11 text-sm';
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-xl bg-accent-100 font-bold text-accent-800 ${cls}`}
    >
      {initials(name.replace(/^Brooks Growth Partners\s*-\s*/, 'Brooks '))}
    </span>
  );
}

/** Heading label with a small icon mark, so colour is never the only cue. */
export function HeadingBadge({ headingId, typeId }: { headingId: string; typeId?: string }) {
  const h = getHeading(headingId);
  if (!h) return null;
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5">
      <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${h.badge}`}>
        <span aria-hidden="true">{h.icon}</span>
        {h.name}
      </span>
      {typeId && <span className="text-xs font-medium text-slate-700">{getTypeName(typeId)}</span>}
    </span>
  );
}

const STATUS_STYLES: Record<string, string> = {
  New: 'bg-blue-50 text-blue-900 border-blue-200',
  Contacted: 'bg-amber-50 text-amber-900 border-amber-200',
  Closed: 'bg-slate-100 text-slate-800 border-slate-300',
  Sent: 'bg-slate-100 text-slate-800 border-slate-300',
  'Provider replied': 'bg-emerald-50 text-emerald-900 border-emerald-200',
  Active: 'bg-emerald-50 text-emerald-900 border-emerald-200',
  Paused: 'bg-slate-100 text-slate-800 border-slate-300',
};

export function StatusBadge({ label }: { label: ProviderEnquiryStatus | 'Sent' | 'Provider replied' | 'Active' | 'Paused' }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[label]}`}>
      {label}
    </span>
  );
}

export function PageTitle({ title, children, actions }: { title: string; children?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{title}</h1>
        {children && <p className="mt-1 max-w-2xl text-slate-700">{children}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Notice({ tone = 'success', children }: { tone?: 'success' | 'info'; children: ReactNode }) {
  const cls = tone === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-blue-200 bg-blue-50 text-blue-900';
  return (
    <div role="status" className={`mb-5 rounded-lg border px-4 py-3 text-sm font-medium ${cls}`}>
      {children}
    </div>
  );
}

export function BackLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-accent-700 hover:underline">
      <span aria-hidden="true">←</span> {children}
    </Link>
  );
}

export function EmptyState({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="card text-center">
      <h2 className="text-lg font-semibold">{title}</h2>
      {children && <p className="mx-auto mt-1 max-w-md text-slate-700">{children}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Field({
  id, label, error, hint, optional, children,
}: { id: string; label: string; error?: string; hint?: string; optional?: boolean; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {label} {optional && <span className="font-normal text-slate-600">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1 text-sm text-slate-600">{hint}</p>}
      {error && <p id={`${id}-error`} className="error-text">{error}</p>}
    </div>
  );
}

/** aria props for an input that may have an error or a hint. */
export function fieldProps(id: string, error?: string, hasHint = false) {
  const described = error ? `${id}-error` : hasHint ? `${id}-hint` : undefined;
  return { id, 'aria-invalid': error ? true : undefined, 'aria-describedby': described } as const;
}
