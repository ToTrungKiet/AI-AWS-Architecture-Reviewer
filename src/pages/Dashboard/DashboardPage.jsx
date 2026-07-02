import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import ErrorIcon from '@mui/icons-material/Error';
import PageHeader from '../../components/PageHeader/PageHeader';
import WelcomeBanner from '../../features/dashboard/components/WelcomeBanner';
import StatisticsGrid from '../../features/dashboard/components/StatisticsGrid';
import QuickActions from '../../features/dashboard/components/QuickActions';
import RecentReviews from '../../features/dashboard/components/RecentReviews';
import SystemStatus from '../../features/dashboard/components/SystemStatus';
import ReviewWorkflow from '../../features/dashboard/components/ReviewWorkflow';
import { ROUTES } from '../../constants/routes';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import useDashboard from '../../features/dashboard/hooks/useDashboard';
import CircularProgress from '@mui/material/CircularProgress';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { stats, recentReviews, isLoading, error, isNetworkError } = useDashboard();

  return (
    <Box>
      {/* Page Header */}
      <PageHeader
        title={t('common.dashboard')}
        subtitle={t('dashboard.welcomeSubtitle')}
        breadcrumbs={[
          { label: t('navigation.dashboard') || 'Home', href: ROUTES.DASHBOARD }, 
          { label: t('common.dashboard') || 'Dashboard' }
        ]}
        action={
          <Button
            variant="contained"
            color="primary"
            startIcon={<CloudUploadIcon />}
            onClick={() => navigate(ROUTES.UPLOAD)}
            sx={{ borderRadius: '12px', px: 3 }}
          >
            {t('common.uploadDiagram')}
          </Button>
        }
      />

      {/* Section Stack */}
      <Stack spacing={4}>
        {/* Welcome Banner */}
        <WelcomeBanner />

        {/* Statistics Cards */}
        <Box sx={{ position: 'relative' }}>
          <SectionLabel>{t('dashboard.overview') || 'Overview'}</SectionLabel>
          {isLoading && (
            <Box sx={{ position: 'absolute', top: 0, right: 0 }}>
              <CircularProgress size={20} />
            </Box>
          )}
          <StatisticsGrid stats={stats} isLoading={isLoading} />
        </Box>

        {/* Quick Actions */}
        <Box>
          <SectionLabel>{t('dashboard.quickActions')}</SectionLabel>
          <QuickActions />
        </Box>

        {/* Recent Reviews Table */}
        <Box>
          <SectionLabel>{t('dashboard.recentReviews')}</SectionLabel>
          {error ? (
            <Box sx={{ textAlign: 'center', py: 4, bgcolor: 'background.paper', borderRadius: 2 }}>
              <ErrorIcon color="error" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="body1" color="error">
                {isNetworkError ? t('common.apiUnavailable') : error}
              </Typography>
            </Box>
          ) : (
            <RecentReviews reviews={recentReviews} isLoading={isLoading} />
          )}
        </Box>

        {/* System Health + Workflow side by side */}
        <Box>
          <SectionLabel>{t('dashboard.system') || 'System'}</SectionLabel>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 5 }}>
              <SystemStatus />
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
              <ReviewWorkflow />
            </Grid>
          </Grid>
        </Box>
      </Stack>
    </Box>
  );
};

// Helper sub-component for section headings
const SectionLabel = ({ children }) => (
  <Box sx={{ mb: 2 }}>
    <Typography variant="h6" fontWeight={600} fontSize="0.9375rem" color="text.primary">
      {children}
    </Typography>
    <Divider sx={{ mt: 1 }} />
  </Box>
);

export default DashboardPage;
