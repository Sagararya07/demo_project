import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { APP_NAME } from '../config';
import { resetDemoData, setSession } from '../data/store';
import { useSession } from '../state/hooks';
import type { Role } from '../types';

export default function Login() {
  const navigate = useNavigate();
  const role = useSession();
  const [resetDone, setResetDone] = useState(false);

  if (role) return <Navigate to={role === 'searcher' ? '/' : '/provider'} replace />;

  function signIn(r: Role) {
    setSession(r);
    navigate(r === 'searcher' ? '/' : '/provider');
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-4 py-10">
      <div className="mb-8 text-center">
        <span aria-hidden="true" className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-600 text-xl font-bold text-white">
          {APP_NAME[0]}
        </span>
        <h1 className="text-3xl font-bold tracking-tight">{APP_NAME}</h1>
        <p className="mx-auto mt-2 max-w-xl text-slate-700">
          A directory of business solutions. One business looks for a company that can solve a need.
          Another company lists the service it offers. This is a demo with made-up data.
        </p>
      </div>

      <h2 className="mb-3 text-center text-sm font-semibold uppercase tracking-wide text-slate-600">Choose a demo account</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <button type="button" onClick={() => signIn('searcher')} className="card text-left transition hover:border-accent-600 hover:shadow-md">
          <span className="text-lg font-semibold text-slate-900">I need a solution</span>
          <span className="mt-1 block text-sm text-slate-700">
            Search for a company, open it and send an enquiry.
          </span>
          <span className="mt-3 block text-sm font-medium text-slate-800">Riya Sharma · Sharma Interiors</span>
        </button>
        <button type="button" onClick={() => signIn('provider')} className="card text-left transition hover:border-accent-600 hover:shadow-md">
          <span className="text-lg font-semibold text-slate-900">I provide a solution</span>
          <span className="mt-1 block text-sm text-slate-700">
            List your service and answer the enquiries that arrive.
          </span>
          <span className="mt-3 block text-sm font-medium text-slate-800">Daniel Brooks · Brooks Growth Partners</span>
        </button>
      </div>

      <p className="mt-6 text-center text-sm text-slate-700">
        No password needed. Nothing is saved outside this browser.
      </p>
      <p className="mt-2 text-center text-sm">
        <button
          type="button"
          className="font-medium text-accent-700 underline hover:text-accent-800"
          onClick={() => {
            resetDemoData();
            setResetDone(true);
          }}
        >
          Reset demo data
        </button>
      </p>
      {resetDone && (
        <p role="status" className="mt-2 text-center text-sm font-medium text-emerald-800">
          Demo data has been restored.
        </p>
      )}
    </main>
  );
}
