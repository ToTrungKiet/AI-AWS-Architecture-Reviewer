import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import PageHeader from '../../components/PageHeader/PageHeader';
import StatCard from '../../components/StatCard/StatCard';
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog';
import HistoryToolbar from '../../features/history/components/HistoryToolbar';
import HistoryFilters from '../../features/history/components/HistoryFilters';
import HistoryTable from '../../features/history/components/HistoryTable';
import useHistory from '../../features/history/hooks/useHistory';
import {
  ROUTES,
  buildProgressRoute,
  buildReportRoute,
} from '../../constants/routes';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';

import AssessmentIcon from '@mui/icons-material/Assessment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SyncIcon from '@mui/icons-material/Sync';
import ErrorIcon from '@mui/icons-material/Error';

const historyBodyFont =
  '"Inter", "Segoe UI Variable Text", "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif';

const historyDisplayFont =
  '"Manrope", "Segoe UI Variable Display", "Segoe UI", "Inter", "Roboto", sans-serif';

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

    navigate(
      review.status === 'COMPLETED'
        ? buildReportRoute(reviewId)
        : buildProgressRoute(reviewId)
    );
  };

  const activeFilterCount =
    filters.status !== 'All' ? 1 : 0;

  return (
    <Box sx={pageRootSx}>
      <Box sx={pageContainerSx}>
        <ThemeScope>
          <PageHeader
            title={t('history.pageTitle')}
            subtitle={t('history.pageSubtitle')}
            breadcrumbs={[
              {
                label:
                  t('navigation.dashboard') || 'Home',
                href: ROUTES.DASHBOARD,
              },
              {
                label:
                  t('navigation.reviewHistory') ||
                  'Review History',
              },
            ]}
          />

          <Stack spacing={{ xs: 2.25, md: 3 }}>
            <Grid container spacing={2}>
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

            <Box sx={workspaceSx}>
              <Stack spacing={2}>
                <HistoryToolbar
                  onSearch={handleSearch}
                  onRefresh={handleRefresh}
                  onToggleFilters={() =>
                    setFiltersOpen((open) => !open)
                  }
                  filtersOpen={filtersOpen}
                  activeFilterCount={activeFilterCount}
                />

                <HistoryFilters
                  visible={filtersOpen}
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onReset={handleResetFilters}
                />

                {error ? (
                  <Box sx={errorSurfaceSx}>
                    <ErrorIcon
                      color="error"
                      sx={{
                        fontSize: 44,
                        mb: 1.25,
                      }}
                    />

                    <Typography
                      sx={{
                        color: 'error.main',
                        fontWeight: 700,
                      }}
                    >
                      {isNetworkError
                        ? t('common.apiUnavailable')
                        : error}
                    </Typography>
                  </Box>
                ) : (
                  <Box
                    sx={{
                      minWidth: 0,
                      overflowX: 'auto',
                    }}
                  >
                    <HistoryTable
                      reviews={paginatedReviews}
                      totalCount={totalCount}
                      page={page}
                      rowsPerPage={rowsPerPage}
                      onPageChange={handlePageChange}
                      onRowsPerPageChange={
                        handleRowsPerPageChange
                      }
                      onDelete={handleDeleteRequest}
                      onView={handleViewReport}
                      isLoading={isLoading}
                    />
                  </Box>
                )}
              </Stack>
            </Box>
          </Stack>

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
        </ThemeScope>
      </Box>
    </Box>
  );
};

const ThemeScope = ({ children }) => (
  <Box sx={themeScopeSx}>{children}</Box>
);

const pageRootSx = {
  minHeight: '100vh',

  pb: {
    xs: 4,
    md: 6,
  },

  bgcolor: 'background.default',
  color: 'text.primary',
  fontFamily: historyBodyFont,
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale',
  textRendering: 'optimizeLegibility',

  backgroundImage: (theme) =>
    `radial-gradient(circle at 0% 0%, ${alpha(
      theme.palette.primary.main,
      theme.palette.mode === 'dark' ? 0.13 : 0.075
    )} 0%, transparent 30%),
    radial-gradient(circle at 100% 15%, ${alpha(
      theme.palette.success.main,
      theme.palette.mode === 'dark' ? 0.07 : 0.045
    )} 0%, transparent 25%)`,
};

const pageContainerSx = {
  width: '100%',
  maxWidth: 1440,
  mx: 'auto',

  px: {
    xs: 2,
    sm: 3,
    md: 4,
  },
};

const workspaceSx = {
  p: {
    xs: 1.5,
    sm: 2,
    md: 2.5,
  },

  bgcolor: 'background.paper',
  color: 'text.primary',

  border: '1px solid',
  borderColor: 'divider',
  borderRadius: 4,

  boxShadow: (theme) =>
    theme.palette.mode === 'dark'
      ? '0 22px 65px rgba(0, 0, 0, 0.3)'
      : '0 22px 65px rgba(15, 23, 42, 0.08)',
};

const errorSurfaceSx = {
  minHeight: 190,

  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',

  textAlign: 'center',

  px: 3,
  py: 4,

  bgcolor: 'background.default',
  color: 'text.primary',

  border: '1px dashed',
  borderColor: 'error.main',
  borderRadius: 3,
};

const themeScopeSx = {
  color: 'text.primary',
  fontFamily: historyBodyFont,

  /* Đồng bộ font chữ toàn trang */
  '& .MuiTypography-body1, & .MuiTypography-body2, & .MuiTypography-caption, & .MuiLink-root, & .MuiBreadcrumbs-root, & .MuiTableCell-root, & .MuiInputBase-root, & .MuiFormLabel-root, & .MuiChip-root, & .MuiTablePagination-root, & p, & span, & a, & input, & textarea, & label':
    {
      fontFamily: `${historyBodyFont} !important`,
      fontFeatureSettings: '"kern" 1, "liga" 1, "calt" 1',
    },

  '& h1, & h2, & h3, & h4, & h5, & h6, & .MuiTypography-h1, & .MuiTypography-h2, & .MuiTypography-h3, & .MuiTypography-h4, & .MuiTypography-h5, & .MuiTypography-h6, & .MuiButton-root, & .MuiCardHeader-title':
    {
      fontFamily: `${historyDisplayFont} !important`,
      fontFeatureSettings: '"kern" 1, "liga" 1',
    },

  /* PageHeader */
  '& .MuiBreadcrumbs-root, & .MuiBreadcrumbs-root a': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
  },

  '& .MuiBreadcrumbs-separator': {
    color: (theme) =>
      `${theme.palette.text.disabled} !important`,
  },

  '& .MuiBreadcrumbs-root, & .MuiBreadcrumbs-root .MuiTypography-root, & .MuiBreadcrumbs-root .MuiLink-root':
    {
      fontSize: {
        xs: '0.9rem',
        md: '0.96rem',
      },
    },

  '& .MuiTypography-h1, & .MuiTypography-h2, & .MuiTypography-h3, & h1, & h2':
    {
      letterSpacing: '-0.035em',
      lineHeight: 1.16,
      fontWeight: '800 !important',
    },

  /* Paper và Card */
  '& .MuiPaper-root, & .MuiCard-root': {
    backgroundImage: 'none !important',

    bgcolor: (theme) =>
      `${theme.palette.background.paper} !important`,

    color: (theme) =>
      `${theme.palette.text.primary} !important`,

    border: '1px solid',

    borderColor: (theme) =>
      `${theme.palette.divider} !important`,

    borderRadius: '16px !important',

    boxShadow: (theme) =>
      theme.palette.mode === 'dark'
        ? '0 16px 48px rgba(0, 0, 0, 0.24)'
        : '0 16px 48px rgba(15, 23, 42, 0.065)',
  },

  /* Typography chính */
  '& .MuiTypography-root': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
    textRendering: 'optimizeLegibility',
  },

  /* Typography phụ */
  '& .MuiTypography-body2, & .MuiTypography-caption, & .MuiTypography-colorTextSecondary':
    {
      color: (theme) =>
        `${theme.palette.text.secondary} !important`,
      letterSpacing: '-0.004em',
      lineHeight: 1.55,
    },

  /* Heading/label HTML thường */
  '& h1, & h2, & h3, & h4, & h5, & h6, & label': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
  },

  '& h3, & h4, & h5, & h6, & .MuiTypography-h3, & .MuiTypography-h4, & .MuiTypography-h5, & .MuiTypography-h6':
    {
      letterSpacing: '-0.025em',
      lineHeight: 1.22,
    },

  /* Text phụ HTML thường */
  '& p': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
  },

  /* List, card title */
  '& .MuiListItemText-primary, & .MuiCardHeader-title': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
  },

  '& .MuiListItemText-secondary, & .MuiCardHeader-subheader': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
  },

  /* StatCard: số liệu và tiêu đề */
  '& .MuiCard-root .MuiTypography-h3, & .MuiCard-root .MuiTypography-h4, & .MuiCard-root .MuiTypography-h5, & .MuiCard-root .MuiTypography-h6':
    {
      color: (theme) =>
        `${theme.palette.text.primary} !important`,
      fontFamily: `${historyDisplayFont} !important`,
      fontWeight: '800 !important',
      letterSpacing: '-0.035em',
    },

  /* Error/Success */
  '& .MuiTypography-colorError': {
    color: (theme) =>
      `${theme.palette.error.main} !important`,
  },

  '& .MuiTypography-colorSuccess': {
    color: (theme) =>
      `${theme.palette.success.main} !important`,
  },

  '& .MuiAlert-root .MuiTypography-root': {
    color: 'inherit !important',
  },

  /* Button */
  '& .MuiButton-root': {
    minHeight: 42,
    borderRadius: '12px',
    textTransform: 'none',
    fontWeight: 700,
    fontFamily: `${historyDisplayFont} !important`,
    letterSpacing: '-0.01em',
  },

  '& .MuiButton-contained': {
    color: (theme) =>
      `${theme.palette.primary.contrastText} !important`,
  },

  '& .MuiButton-contained .MuiSvgIcon-root': {
    color: 'inherit !important',
  },

  '& .MuiButton-outlined': {
    color: (theme) =>
      `${theme.palette.mode === 'dark'
        ? theme.palette.common.white
        : theme.palette.text.primary} !important`,

    borderColor: (theme) =>
      `${theme.palette.mode === 'dark'
        ? alpha(theme.palette.common.white, 0.34)
        : theme.palette.divider} !important`,
  },

  '& .MuiButton-outlined:hover': {
    bgcolor: (theme) =>
      theme.palette.mode === 'dark'
        ? alpha(theme.palette.common.white, 0.08)
        : alpha(theme.palette.common.black, 0.04),

    borderColor: (theme) =>
      `${theme.palette.mode === 'dark'
        ? alpha(theme.palette.common.white, 0.62)
        : theme.palette.text.primary} !important`,
  },

  '& .MuiButton-outlined .MuiSvgIcon-root': {
    color: 'inherit !important',
  },

  '& .MuiIconButton-root': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
  },

  '& .MuiIconButton-root:hover': {
    bgcolor: 'action.hover',
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
  },

  /* Input */
  '& .MuiInputBase-root': {
    bgcolor: 'background.paper',
    color: 'text.primary',
    borderRadius: '12px',
    fontFamily: historyBodyFont,
  },

  '& .MuiInputBase-input': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
  },

  '& .MuiInputBase-input::placeholder': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
    opacity: 1,
  },

  '& .MuiInputLabel-root, & .MuiFormLabel-root': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
  },

  '& .MuiInputLabel-root.Mui-focused, & .MuiFormLabel-root.Mui-focused':
    {
      color: (theme) =>
        `${theme.palette.primary.main} !important`,
    },

  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: (theme) =>
      `${theme.palette.divider} !important`,
  },

  '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline':
    {
      borderColor: (theme) =>
        `${theme.palette.text.secondary} !important`,
    },

  '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline':
    {
      borderColor: (theme) =>
        `${theme.palette.primary.main} !important`,
    },

  /* Select/Menu */
  '& .MuiSelect-select': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
  },

  '& .MuiSelect-icon': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
  },

  /* Chips */
  '& .MuiChip-root': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
    borderColor: (theme) =>
      `${theme.palette.divider} !important`,
  },

  '& .MuiChip-label': {
    color: 'inherit !important',
  },

  /* Table */
  '& .MuiTable-root': {
    bgcolor: 'background.paper',
    color: 'text.primary',
  },

  '& .MuiTableCell-root': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,

    borderColor: (theme) =>
      `${theme.palette.divider} !important`,

    fontFamily: `${historyBodyFont} !important`,
    letterSpacing: '-0.004em',
    lineHeight: 1.5,
  },

  '& .MuiTableHead-root .MuiTableCell-root': {
    bgcolor: (theme) =>
      `${theme.palette.action.hover} !important`,

    color: (theme) =>
      `${theme.palette.text.primary} !important`,

    fontWeight: 800,
    fontFamily: `${historyDisplayFont} !important`,
    letterSpacing: '-0.012em',
  },

  '& .MuiTableBody-root .MuiTableRow-root': {
    bgcolor: 'background.paper',
  },

  '& .MuiTableRow-root:hover': {
    bgcolor: 'action.hover',
  },

  /* Pagination */
  '& .MuiTablePagination-root': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
  },

  '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows':
    {
      color: (theme) =>
        `${theme.palette.text.secondary} !important`,
    },

  '& .MuiTablePagination-select': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
  },

  '& .MuiTablePagination-selectIcon': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
  },

  /* Checkbox/Radio */
  '& .MuiCheckbox-root, & .MuiRadio-root': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
  },

  '& .MuiCheckbox-root.Mui-checked, & .MuiRadio-root.Mui-checked':
    {
      color: (theme) =>
        `${theme.palette.primary.main} !important`,
    },

  /* Dialog */
  '& .MuiDialog-paper': {
    bgcolor: (theme) =>
      `${theme.palette.background.paper} !important`,

    color: (theme) =>
      `${theme.palette.text.primary} !important`,
  },

  '& .MuiDialogTitle-root': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
    fontFamily: `${historyDisplayFont} !important`,
    fontWeight: '800 !important',
    letterSpacing: '-0.025em',
  },

  '& .MuiDialogContentText-root': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
    fontFamily: `${historyBodyFont} !important`,
    lineHeight: 1.65,
  },
};

export default HistoryPage;
