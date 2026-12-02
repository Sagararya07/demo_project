import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom';
import { APP_NAME } from '../config';
import { setSession } from '../data/store';
import { useSession } from '../state/hooks';
import type { Role } from '../types';

const ROLE_LABEL: Record<Role, string> = { searcher: 'Needs a solution', provider: 'Provides a solution' };
const HOME: Record<Role, string> = { searcher: '/', provider: '/provider' };

const navCls = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-2.5 py-1.5 text-sm font-medium ${isActive ? 'bg-accent-50 text-accent-800' : 'text-slate-700 hover:bg-slate-100'}`;

export function TopBar({ role }: { role: Role }) {
  const navigate = useNavigate();
  const other: Role = role === 'searcher' ? 'provider' : 'searcher';

  function switchRole() {
    setSession(other);
    navigate(HOME[other]);
  }
  function signOut() {
    setSession(null);
    navigate('/login');
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
        <Link to={HOME[role]} className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <span aria-hidden="true" className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent-600 text-white">{APP_NAME[0]}</span>
          {APP_NAME}
        </Link>
        <span className="rounded-full border border-slate-300 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-slate-800" data-testid="role-label">
          {ROLE_LABEL[role]}
        </span>
        <nav aria-label="Main" className="order-last flex w-full flex-wrap items-center gap-1 sm:order-none sm:w-auto">
          {role === 'searcher' ? (
            <>
              <NavLink to="/" end className={navCls}>Home</NavLink>
              <NavLink to="/search" className={navCls}>Search</NavLink>
              <NavLink to="/enquiries" className={navCls}>My enquiries</NavLink>
            </>
          ) : (
            <>
              <NavLink to="/provider" end className={navCls}>Dashboard</NavLink>
              <NavLink to="/provider/listings" className={navCls}>My listings</NavLink>
              <NavLink to="/provider/enquiries" className={navCls}>Enquiries</NavLink>
            </>
          )}
        </nav>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <NavLink to="/guide" className={navCls}>Demo guide</NavLink>
          <button type="button" onClick={switchRole} className="btn-secondary !py-1.5">
            Switch role
          </button>
          <button type="button" onClick={signOut} className="btn-secondary !py-1.5">
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}

/** Wraps the signed-in screens. Sends people to sign in, or to their own home if the role is wrong. */
export function Shell({ allow }: { allow?: Role }) {
  const role = useSession();
  if (!role) return <Navigate to="/login" replace />;
  if (allow && role !== allow) return <Navigate to={HOME[role]} replace />;
  return (
    <div className="min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Skip to main content
      </a>
      <TopBar role={role} />
      <main id="main" className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
      <footer className="mx-auto max-w-6xl px-4 pb-10 text-xs text-slate-600">
        Demo only. All companies, people and numbers are made up. Nothing is sent or paid.
      </footer>
    </div>
  );
}
