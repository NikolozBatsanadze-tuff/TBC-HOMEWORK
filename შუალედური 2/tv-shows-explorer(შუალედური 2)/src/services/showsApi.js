const TVMAZE_SHOWS_URL = 'https://api.tvmaze.com/shows';

/**
 * Fetches TV shows list from the public TVMaze API.
 * Accepts an AbortSignal to cancel in-flight requests on unmount or retry.
 */
export async function fetchShows(signal) {
  const response = await fetch(TVMAZE_SHOWS_URL, { signal });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error('Unexpected response format received from TVMaze API.');
  }

  return data;
}