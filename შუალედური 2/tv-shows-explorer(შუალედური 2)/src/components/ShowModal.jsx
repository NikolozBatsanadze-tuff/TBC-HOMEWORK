import { useEffect } from 'react';
import { FALLBACK_POSTER } from '../constants/filters';
import {
  formatChannel,
  formatGenres,
  formatPremieredDate,
  formatRating,
  stripHtml,
} from '../utils/formatters';

function DetailItem({ label, value }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
      <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</dt>
      <dd className="mt-1 text-sm font-medium text-slate-800">{value}</dd>
    </div>
  );
}

function ShowModal({ show, onClose }) {
  useEffect(() => {
    if (!show) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [show, onClose]);

  if (!show) return null;

  const posterSrc = show.image?.original || show.image?.medium || FALLBACK_POSTER;
  const cleanSummary = stripHtml(show.summary);

  const details = [
    { label: 'Rating', value: `${formatRating(show.rating)} / 10` },
    { label: 'Status', value: show.status || 'N/A' },
    { label: 'Premiered', value: formatPremieredDate(show.premiered) },
    { label: 'Network / Channel', value: formatChannel(show) },
  ];

  const handleImageError = (e) => {
    if (e.currentTarget.src !== FALLBACK_POSTER) {
      e.currentTarget.src = FALLBACK_POSTER;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="show-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close show details"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-md transition hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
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
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr]">
          <div className="aspect-[3/4] w-full bg-slate-100 md:h-full md:aspect-auto">
            <img
              src={posterSrc}
              alt={show.name ? `${show.name} poster` : 'TV show poster'}
              onError={handleImageError}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-8">
            <h2 id="show-modal-title" className="pr-8 text-2xl font-bold text-slate-900">
              {show.name}
            </h2>

            <p className="mt-1.5 text-sm font-medium text-indigo-600">{formatGenres(show.genres)}</p>

            <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {details.map((item) => (
                <DetailItem key={item.label} label={item.label} value={item.value} />
              ))}
            </dl>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Synopsis
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{cleanSummary}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShowModal;