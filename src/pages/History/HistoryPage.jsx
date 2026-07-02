import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import PageHeader from '../../components/PageHeader/PageHeader';
import StatCard from '../../components/StatCard/StatCard';
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog';
import HistoryToolbar from '../../features/history/components/HistoryToolbar';
import HistoryFilters from '../../features/history/components/HistoryFilters';
import HistoryTable from '../../features/history/components/HistoryTable';
import useHistory from '../../features/history/hooks/useHistory';
import { ROUTES, buildProgressRoute, buildReportRoute } from '../../constants/routes';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';

// Icons for StatCards
import AssessmentIcon from '@mui/icons-material/Assessment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SyncIcon from '@mui/icons-material/Sync';
import ErrorIcon from '@mui/icons-material/Error';

/**
 * HistoryPage
 * Thin assembly page — all state from useHistory hook.
 *
 * Future API integration:
 *   Modify useHistory.js to call reviewService.getReviews().
 *   This file does NOT need to change.
 */
const HistoryPage = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const {
    paginatedReviews,
    totalCount,
    stats,
    isLoading,
    error,
    isNetworkError,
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
  } = useHistory();

  const handleViewReport = (review) => {
    const reviewId = review.reviewId || review.id;
    if (review.status === 'COMPLETED') {
      navigate(buildReportRoute(reviewId));
    } else {
      navigate(buildProgressRoute(reviewId));
    }
  };

  // Count active non-default filters for badge
  const activeFilterCount = filters.status !== 'All' ? 1 : 0;

  return (
    <Box>
      {/* ─── Page Header ─────────────────────────────────────────────────── */}
      <PageHeader
        title={t('history.pageTitle')}
        subtitle={t('history.pageSubtitle')}
        breadcrumbs={[
          { label: t('navigation.dashboard') || 'Home', href: ROUTES.DASHBOARD },
          { label: t('navigation.reviewHistory') || 'Review History' },
        ]}
      />

      <Stack spacing={3}>
        {/* ─── Summary Statistics ──────────────────────────────────────────── */}
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              title={t('history.totalReviews')}
              value={stats.total}
              icon={<AssessmentIcon />}
              color="primary"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              title={t('common.completed')}
              value={stats.completed}
              icon={<CheckCircleIcon />}
              color="success"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              title={t('common.processing')}
              value={stats.processing}
              icon={<SyncIcon />}
              color="info"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              title={t('common.failed')}
              value={stats.failed}
              icon={<ErrorIcon />}
              color="error"
            />
          </Grid>
        </Grid>

        {/* ─── Toolbar ────────────────────────────────────────────────────── */}
        <HistoryToolbar
          onSearch={handleSearch}
          onRefresh={handleRefresh}
          onToggleFilters={() => setFiltersOpen((o) => !o)}
          filtersOpen={filtersOpen}
          activeFilterCount={activeFilterCount}
        />

        {/* ─── Filters Panel ───────────────────────────────────────────────── */}
        <HistoryFilters
          visible={filtersOpen}
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleResetFilters}
        />

        {/* ─── History Table with pagination ───────────────────────────────── */}
        {error ? (
          <Box sx={{ textAlign: 'center', py: 4, bgcolor: 'background.paper', borderRadius: 2 }}>
            <ErrorIcon color="error" sx={{ fontSize: 40, mb: 1 }} />
            <Typography variant="body1" color="error">
              {isNetworkError ? t('common.apiUnavailable') : error}
            </Typography>
          </Box>
        ) : (
          <HistoryTable
            reviews={paginatedReviews}
            totalCount={totalCount}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
            onDelete={handleDeleteRequest}
            onView={handleViewReport}
            isLoading={isLoading}
          />
        )}
      </Stack>

      {/* ─── Delete confirmation dialog ──────────────────────────────────── */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={t('history.deleteConfirmTitle')}
        message={t('history.deleteConfirmMsg')}
        confirmLabel={t('common.delete')}
        cancelLabel={t('common.cancel')}
        severity="error"
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />
    </Box>
  );
};

export default HistoryPage;
