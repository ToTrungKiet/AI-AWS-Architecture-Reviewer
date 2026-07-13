import { useState, useMemo, useCallback, useEffect } from 'react';
import { getReviews } from '../../../services/history/historyService';

const DEFAULT_FILTERS = {
  status: 'All',
  sortBy: 'uploadTime_desc',
};

/**
 * useHistory — all state for the Review History feature.
 * Fetches data from GET /reviews on mount and on refresh.
 * All filtering/sorting/pagination logic operates on the API data.
 */
const useHistory = () => {
  const [allReviews, setAllReviews] = useState([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [fetchError, setFetchError] = useState(null);
  const [isNetworkError, setIsNetworkError] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // ─── Fetch from API ───────────────────────────────────────────────────────
  const loadReviews = useCallback(async () => {
    setIsLoadingData(true);
    setFetchError(null);
    setIsNetworkError(false);
    try {
      const data = await getReviews();
      setAllReviews(Array.isArray(data) ? data : []);
    } catch (err) {
      setFetchError(err.message || 'Failed to load review history.');
      setIsNetworkError(err.isNetworkError || false);
      setAllReviews([]);
    } finally {
      setIsLoadingData(false);
    }
  }, []);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  // ─── Search + Filter + Sort pipeline ─────────────────────────────────────

  const processedReviews = useMemo(() => {
    let result = [...allReviews];

    // 1. Search by ID, name, or filename (case-insensitive)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (r) =>
          (r.id || '').toLowerCase().includes(q) ||
          (r.architectureName || '').toLowerCase().includes(q) ||
          (r.fileName || '').toLowerCase().includes(q),
      );
    }

    // 2. Status filter
    if (filters.status && filters.status !== 'All') {
      result = result.filter((r) => r.status === filters.status);
    }

    // 3. Sort
    result.sort((a, b) => {
      switch (filters.sortBy) {
        case 'uploadTime_asc':
          return new Date(a.uploadTime) - new Date(b.uploadTime);
        case 'score_desc':
          return b.score - a.score;
        case 'score_asc':
          return a.score - b.score;
        case 'uploadTime_desc':
        default:
          return new Date(b.uploadTime) - new Date(a.uploadTime);
      }
    });

    return result;
  }, [allReviews, searchQuery, filters]);

  // ─── Paginated slice ──────────────────────────────────────────────────────

  const paginatedReviews = useMemo(() => {
    const start = page * rowsPerPage;
    return processedReviews.slice(start, start + rowsPerPage);
  }, [processedReviews, page, rowsPerPage]);

  // ─── Summary stats ────────────────────────────────────────────────────────

  const stats = useMemo(() => ({
    total: allReviews.length,
    completed: allReviews.filter((r) => r.status === 'COMPLETED' || r.status === 'REPORT_GENERATED').length,
    processing: allReviews.filter((r) => [
      'ANALYZING', 'ANALYZED', 'UPLOADING', 'UPLOADED', 'PROCESSING',
      'EXTRACTING', 'COST_ESTIMATING', 'GENERATING_REPORT', 'WAITING',
    ].includes(r.status)).length,
    failed: allReviews.filter((r) => r.status === 'FAILED').length,
  }), [allReviews]);

  // ─── Handlers ─────────────────────────────────────────────────────────────

  const handleSearch = useCallback((q) => {
    setSearchQuery(q);
    setPage(0);
  }, []);

  const handleFilterChange = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(0);
  }, []);

  const handleResetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    setPage(0);
  }, []);

  const handlePageChange = useCallback((_, newPage) => setPage(newPage), []);

  const handleRowsPerPageChange = useCallback((e) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  }, []);

  const handleDeleteRequest = useCallback((review) => setDeleteTarget(review), []);
  const handleDeleteCancel = useCallback(() => setDeleteTarget(null), []);
  const handleDeleteConfirm = useCallback(() => {
    if (!deleteTarget) return;
    // Optimistic local removal; in future: call DELETE /reviews/:id
    setAllReviews((prev) => prev.filter((r) => r.id !== deleteTarget.id));
    setDeleteTarget(null);
  }, [deleteTarget]);

  const handleRefresh = useCallback(() => {
    loadReviews();
  }, [loadReviews]);

  return {
    paginatedReviews,
    totalCount: processedReviews.length,
    stats,
    isLoading: isLoadingData,
    error: fetchError,
    isNetworkError,
    searchQuery,
    filters,
    filtersOpen,
    page,
    rowsPerPage,
    deleteTarget,
    handleSearch,
    handleFilterChange,
    handleResetFilters,
    handlePageChange,
    handleRowsPerPageChange,
    handleDeleteRequest,
    handleDeleteCancel,
    handleDeleteConfirm,
    handleRefresh,
    setFiltersOpen,
  };
};

export default useHistory;
