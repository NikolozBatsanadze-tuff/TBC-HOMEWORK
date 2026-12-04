function Navbar({ totalCount, filteredCount, loading }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="7" width="20" height="15" rx="2" ry="2" />
              <polyline points="17 2 12 7 7 2" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              TV Shows Explorer
            </h1>
            <p className="text-xs text-slate-500 sm:text-sm">
              Discover top series, genres, ratings, and broadcast details
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-sm font-medium text-slate-700 sm:self-auto">
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
          {loading ? (
            <span>Loading shows...</span>
          ) : (
            <span>
              Showing <strong className="font-semibold text-indigo-600">{filteredCount}</strong> of{' '}
              <strong className="font-semibold text-slate-900">{totalCount}</strong> shows
            </span>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;