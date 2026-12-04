import ShowCard from './ShowCard';

function ShowGrid({ shows, onSelectShow, onResetFilters }) {
  if (shows.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </div>
        <h3 className="text-base font-semibold text-slate-900">No shows matched your search</h3>
        <p className="mt-1 max-w-md text-sm text-slate-500">
          Try changing your search query, genre, or status filter.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Clear all filters
        </button>
      </div>
    );
  }

  return (
    <section
      aria-label="TV shows list"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {shows.map((show) => (
        <ShowCard key={show.id} show={show} onSelect={onSelectShow} />
      ))}
    </section>
  );
}

export default ShowGrid;