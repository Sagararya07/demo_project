import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-slate-700">We could not find that page. It may have been moved or deleted.</p>
      <Link to="/" className="btn-primary mt-6">Go to the start</Link>
    </main>
  );
}
