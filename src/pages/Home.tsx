import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CitySelect } from '../components/CitySelect';
import { HEADINGS } from '../data/taxonomy';
import { DEMO_SEARCHER } from '../data/people';
import { APP_NAME } from '../config';
import { filtersToParams, DEFAULT_FILTERS } from '../lib/search';

export default function Home() {
  const navigate = useNavigate();
  const [text, setText] = useState('');
  const [city, setCity] = useState('');

  function submit(e: FormEvent) {
    e.preventDefault();
    navigate('/search?' + filtersToParams({ ...DEFAULT_FILTERS, text, city }).toString());
  }

  return (
    <div>
      <section className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Hello, {DEMO_SEARCHER.name.split(' ')[0]}. What does your business need?</h1>
        <p className="mt-2 max-w-2xl text-slate-700">
          Find a company on {APP_NAME} that can provide the solution, then send it an enquiry.
        </p>
        <form onSubmit={submit} className="card mt-6 grid gap-4 sm:grid-cols-[1fr_16rem_auto] sm:items-end" role="search">
          <div>
            <label htmlFor="home-q" className="label">What do you need?</label>
            <input id="home-q" className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder="For example: renovation enquiries" />
          </div>
          <div>
            <label htmlFor="home-city" className="label">Location</label>
            <CitySelect id="home-city" value={city} onChange={setCity} />
          </div>
          <button type="submit" className="btn-primary">Search</button>
        </form>
      </section>

      <section aria-labelledby="browse">
        <h2 id="browse" className="mb-4 text-xl font-semibold">Or browse by heading</h2>
        <div className="grid gap-5 lg:grid-cols-3">
          {HEADINGS.map((h) => (
            <article key={h.id} className={`card border-t-4 ${h.stripe} flex flex-col`}>
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <span aria-hidden="true" className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border text-base ${h.badge}`}>{h.icon}</span>
                <Link to={`/search?heading=${h.id}`} className="hover:underline">{h.name}</Link>
              </h3>
              <p className="mt-2 text-slate-700">{h.tagline}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${h.name} types`}>
                {h.types.map((t) => (
                  <li key={t.id}>
                    <Link
                      to={`/search?heading=${h.id}&type=${t.id}`}
                      className="chip hover:bg-accent-100 hover:text-accent-800"
                    >
                      {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-5">
                <Link to={`/search?heading=${h.id}`} className="btn-secondary">See all {h.name.toLowerCase()}</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
