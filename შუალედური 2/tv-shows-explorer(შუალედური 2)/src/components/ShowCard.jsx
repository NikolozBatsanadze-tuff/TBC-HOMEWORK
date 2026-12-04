import { FALLBACK_POSTER } from '../constants/filters';
import { formatRating } from '../utils/formatters';

const STATUS_BADGE_CLASSES = {
  Running: 'bg-emerald-500/90 text-white',
  Ended: 'bg-slate-900/80 text-white',
  'To Be Determined': 'bg-amber-500/90 text-white',
  'In Development': 'bg-indigo-600/90 text-white',
};

function ShowCard({ show, onSelect }) {
  const posterSrc = show.image?.medium || show.image?.original || FALLBACK_POSTER;
  const ratingText = formatRating(show.rating);
  const genres = Array.isArray(show.genres) ? show.genres.slice(0, 3) : [];
  const statusClass = STATUS_BADGE_CLASSES[show.status] || 'bg-slate-700/85 text-white';

  const handleImageError = (e) => {
    if (e.currentTarget.src !== FALLBACK_POSTER) {
      e.currentTarget.src = FALLBACK_POSTER;
    }
  };

  return (
    <button
      type="button"
      onClick={() => onSelect(show)}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100">
        <img
          src={posterSrc}
          alt={show.name ? `${show.name} poster` : 'TV show poster'}
          loading="lazy"
          onError={handleImageError}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />

        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur-sm ${statusClass}`}
        >
          {show.status || 'Unknown'}
        </span>

        <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-slate-900/80 px-2.5 py-1 text-xs font-semibold text-amber-300 backdrop-blur-sm">
          <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.446a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.446a1 1 0 00-1.176 0l-3.367 2.446c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
          </svg>
          {ratingText}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <h2 className="line-clamp-1 text-base font-bold text-slate-900 group-hover:text-indigo-600">
          {show.name || 'Untitled Show'}
        </h2>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {genres.length > 0 ? (
            genres.map((genre) => (
              <span
                key={genre}
                className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600"
              >
                {genre}
              </span>
            ))
          ) : (
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">
              Uncategorized
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

export default ShowCard;