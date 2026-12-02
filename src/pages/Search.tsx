import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CitySelect } from '../components/CitySelect';
import { ProviderCard } from '../components/ProviderCard';
import { EmptyState, PageTitle } from '../components/ui';
import { HEADINGS, typesForHeading } from '../data/taxonomy';
import { DEFAULT_FILTERS, filtersToParams, paramsToFilters, searchListings, type SearchFilters, type SortKey } from '../lib/search';
import { useData } from '../state/hooks';

export default function Search() {
  const [params, setParams] = useSearchParams();
  const { listings } = useData();

  // The filters live in component state so fast changes never overwrite each other.
  // The URL is kept in step both ways, so a search can be shared, reloaded or reached from a link.
  const urlKey = params.toString();
  const [filters, setFilters] = useState<SearchFilters>(() => paramsToFilters(params));
  const filtersKey = filtersToParams(filters).toString();

  useEffect(() => {
    // URL changed from outside (a link, Back, reload): copy it into the filters.
    if (urlKey !== filtersKey) setFilters(paramsToFilters(new URLSearchParams(urlKey)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlKey]);

  useEffect(() => {
    // Filters changed by the person: write them to the URL.
    if (filtersKey !== urlKey) setParams(filtersToParams(filters), { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtersKey]);

  const types = typesForHeading(filters.heading);
  // If the URL has a type that does not belong to the heading, ignore the type.
  const effective: SearchFilters =
    filters.type && !types.some((t) => t.id === filters.type) ? { ...filters, type: '' } : filters;

  const results = useMemo(
    () => searchListings(listings, effective),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [listings, effective.heading, effective.type, effective.text, effective.city, effective.sort],
  );

  function update(patch: Partial<SearchFilters>) {
    setFilters((cur) => {
      const next = { ...cur, ...patch };
      if (patch.heading !== undefined && patch.heading !== cur.heading) next.type = '';
      return next;
    });
  }
  function clearAll() {
    setFilters(DEFAULT_FILTERS);
  }

  const hasFilters = effective.heading || effective.type || effective.text.trim() || effective.city;

  return (
    <div>
      <PageTitle title="Find a solution">Narrow down by heading, type, what you need and where.</PageTitle>

      <form className="card mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5" role="search" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="f-heading" className="label">Main heading</label>
          <select id="f-heading" className="input" value={effective.heading} onChange={(e) => update({ heading: e.target.value })}>
            <option value="">All headings</option>
            {HEADINGS.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="f-type" className="label">Type</label>
          <select id="f-type" className="input" value={effective.type} onChange={(e) => update({ type: e.target.value })} disabled={!effective.heading}>
            <option value="">{effective.heading ? 'All types' : 'Choose a heading first'}</option>
            {types.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="f-q" className="label">What do you need?</label>
          <input id="f-q" className="input" value={effective.text} onChange={(e) => update({ text: e.target.value })} placeholder="For example: roof repair" />
        </div>
        <div>
          <label htmlFor="f-city" className="label">Location</label>
          <CitySelect id="f-city" value={effective.city} onChange={(city) => update({ city })} />
        </div>
        <div>
          <label htmlFor="f-sort" className="label">Sort</label>
          <select id="f-sort" className="input" value={effective.sort} onChange={(e) => update({ sort: e.target.value as SortKey })}>
            <option value="best">Best match</option>
            <option value="az">A to Z</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </form>

      <div className="mb-3 flex items-center justify-between">
        <p className="font-medium text-slate-800" role="status" aria-live="polite" data-testid="result-count">
          {results.length} {results.length === 1 ? 'result' : 'results'}
        </p>
        {hasFilters && (
          <button type="button" className="text-sm font-medium text-accent-700 underline" onClick={clearAll}>
            Clear filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <EmptyState
          title="No companies match your search"
          action={<button type="button" className="btn-primary" onClick={clearAll}>Clear filters</button>}
        >
          Try a different type, fewer words, or choose “Anywhere” for the location.
        </EmptyState>
      ) : (
        <>
          <h2 className="sr-only">Results</h2>
        <ul className="space-y-4">
          {results.map((l) => <ProviderCard key={l.id} listing={l} city={effective.city} />)}
        </ul>
        </>
      )}
    </div>
  );
}
