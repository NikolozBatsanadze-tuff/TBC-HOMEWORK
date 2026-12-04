/**
 * Removes HTML tags and decodes HTML entities safely without rendering raw HTML.
 */
export function stripHtml(htmlString) {
  if (!htmlString || typeof htmlString !== 'string') {
    return 'No description available.';
  }

  if (typeof DOMParser !== 'undefined') {
    const doc = new DOMParser().parseFromString(htmlString, 'text/html');
    const text = doc.body.textContent?.trim();
    return text || 'No description available.';
  }

  const cleaned = htmlString.replace(/<[^>]*>/g, '').trim();
  return cleaned || 'No description available.';
}

/**
 * Formats TVMaze rating (number 0-10 or null).
 */
export function formatRating(rating) {
  const average = rating?.average;
  if (typeof average !== 'number' || !Number.isFinite(average)) {
    return 'N/A';
  }
  return average.toFixed(1);
}

/**
 * Formats premiered date string (YYYY-MM-DD) into a readable date.
 */
export function formatPremieredDate(premiered) {
  if (!premiered) return 'N/A';
  const parsed = new Date(premiered);
  if (Number.isNaN(parsed.getTime())) return premiered;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed);
}

/**
 * Resolves TV network or streaming web channel name.
 */
export function formatChannel(show) {
  return show?.network?.name || show?.webChannel?.name || 'N/A';
}

/**
 * Formats genres array into a readable string.
 */
export function formatGenres(genres) {
  if (!Array.isArray(genres) || genres.length === 0) {
    return 'Uncategorized';
  }
  return genres.join(', ');
}