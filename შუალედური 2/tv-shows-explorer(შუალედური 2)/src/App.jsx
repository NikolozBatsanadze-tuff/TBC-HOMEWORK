import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ErrorMessage from './components/ErrorMessage';
import FilterPanel from './components/FilterPanel';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Pagination from './components/Pagination';
import SearchBar from './components/SearchBar';
import ShowGrid from './components/ShowGrid';
import ShowModal from './components/ShowModal';
import { ITEMS_PER_PAGE, SORT_OPTIONS } from './constants/filters';
import { fetchShows } from './services/showsApi';

const SORT_COMPARATORS = {
  'rating-desc': (a, b) => (b.rating?.average ?? -1) - (a.rating?.average ?? -1),
  'rating-asc': (a, b) => (a.rating?.average ?? Infinity) - (b.rating?.average ?? Infinity),
  'name-asc': (a, b) => (a.name || '').localeCompare(b.name || ''),
  'name-desc': (a, b) => (b.name || '').localeCompare(a.name || ''),
};

function App() {
  const [shows, setShows] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [sortBy, setSortBy] = useState('rating-desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedShow, setSelectedShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const abortControllerRef = useRef(null);

  const loadShows = useCallback(async () => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const data = await fetchShows(controller.signal);
      if (!controller.signal.aborted) {
        setShows(data);
      }
    } catch (err) {
      if (err.name === 'AbortError' || controller.signal.aborted) {
        return;
      }
      setError(err.message || 'Failed to fetch TV shows.');
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    loadShows();

    return () => {
      abortControllerRef.current?.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedGenre, selectedStatus, sortBy]);

  const availableGenres = useMemo(() => {
    const genreSet = new Set();
    shows.forEach((show) => {
      show.genres?.forEach((genre) => genreSet.add(genre));
    });
    return ['All', ...Array.from(genreSet).sort((a, b) => a.localeCompare(b))];
  }, [shows]);

  const availableStatuses = useMemo(() => {
    const statusSet = new Set();
    shows.forEach((show) => {
      if (show.status) statusSet.add(show.status);
    });
    return ['All', ...Array.from(statusSet)];
  }, [shows]);

  const filteredShows = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = shows.filter((show) => {
      const matchesStatus = selectedStatus === 'All' || show.status === selectedStatus;
      if (!matchesStatus) return false;

      const matchesGenre =
        selectedGenre === 'All' ||
        (Array.isArray(show.genres) && show.genres.includes(selectedGenre));
      if (!matchesGenre) return false;

      if (!normalizedQuery) return true;
      return (show.name || '').toLowerCase().includes(normalizedQuery);
    });

    const comparator = SORT_COMPARATORS[sortBy] || SORT_COMPARATORS['rating-desc'];
    return [...filtered].sort(comparator);
  }, [shows, searchQuery, selectedGenre, selectedStatus, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredShows.length / ITEMS_PER_PAGE));

  const paginatedShows = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredShows.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredShows, currentPage]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedGenre !== 'All' ||
    selectedStatus !== 'All' ||
    sortBy !== 'rating-desc';

  const handleSearchSubmit = () => {
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedGenre('All');
    setSelectedStatus('All');
    setSortBy('rating-desc');
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseModal = useCallback(() => {
    setSelectedShow(null);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        totalCount={shows.length}
        filteredCount={filteredShows.length}
        loading={loading}
      />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="mb-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSearchSubmit={handleSearchSubmit}
            onClearSearch={() => setSearchQuery('')}
          />

          <FilterPanel
            genres={availableGenres}
            selectedGenre={selectedGenre}
            onGenreChange={setSelectedGenre}
            statuses={availableStatuses}
            selectedStatus={selectedStatus}
            onStatusChange={setSelectedStatus}
            sortOptions={SORT_OPTIONS}
            sortBy={sortBy}
            onSortChange={setSortBy}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={handleResetFilters}
          />
        </section>

        {loading && <Loader />}

        {!loading && error && <ErrorMessage message={error} onRetry={loadShows} />}

        {!loading && !error && (
          <>
            <ShowGrid
              shows={paginatedShows}
              onSelectShow={setSelectedShow}
              onResetFilters={handleResetFilters}
            />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </main>

      <ShowModal show={selectedShow} onClose={handleCloseModal} />
    </div>
  );
}

export default App;