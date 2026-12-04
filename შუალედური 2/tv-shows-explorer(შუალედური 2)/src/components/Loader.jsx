function Loader() {
  return (
    <div className="space-y-6" role="status" aria-live="polite">
      <div className="flex items-center justify-center gap-3 py-4 text-sm font-medium text-slate-600">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
        <span>Fetching TV shows...</span>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <div
            key={index}
            className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white"
          >
            <div className="aspect-[3/4] w-full bg-slate-200" />
            <div className="space-y-3 p-4">
              <div className="h-5 w-3/4 rounded bg-slate-200" />
              <div className="flex gap-2">
                <div className="h-4 w-16 rounded bg-slate-100" />
                <div className="h-4 w-16 rounded bg-slate-100" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Loader;