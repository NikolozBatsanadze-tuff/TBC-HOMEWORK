export const SORT_OPTIONS = [
  { value: 'rating-desc', label: 'Rating (High → Low)' },
  { value: 'rating-asc', label: 'Rating (Low → High)' },
  { value: 'name-asc', label: 'Name (A → Z)' },
  { value: 'name-desc', label: 'Name (Z → A)' },
];

export const ITEMS_PER_PAGE = 12;

export const FALLBACK_POSTER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='420' height='590' viewBox='0 0 420 590'%3E%3Crect width='420' height='590' fill='%23e2e8f0'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2364748b' font-family='sans-serif' font-size='22' font-weight='600'%3ENo Poster Available%3C/text%3E%3C/svg%3E";