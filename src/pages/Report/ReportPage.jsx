import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import ErrorIcon from '@mui/icons-material/Error';
import PageHeader from '../../components/PageHeader/PageHeader';
import ReportSummary from '../../features/report/components/ReportSummary';
import OverallScore from '../../features/report/components/OverallScore';
import AIAnalysisSummary from '../../features/report/components/AIAnalysisSummary';
import ArchitectureOverview from '../../features/report/components/ArchitectureOverview';
import AwsServicesList from '../../features/report/components/AwsServicesList';
import WellArchitectedSection from '../../features/report/components/WellArchitectedSection';
import RecommendationList from '../../features/report/components/RecommendationList';
import RiskSummary from '../../features/report/components/RiskSummary';
import BestPractices from '../../features/report/components/BestPractices';
import ReportActions from '../../features/report/components/ReportActions';
import useReport from '../../features/report/hooks/useReport';
import { ROUTES } from '../../constants/routes';
import { useNavigate, useParams } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';

/**
 * ReportPage
 * Main assembly component. Thin wrapper — delegates to specialized presentation components.
 */
const ReportPage = () => {
  const { reviewId } = useParams();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const {
    report,
    isLoading,
    isError,
    errorMessage,
    isNetworkError,
    isDownloading,
    handleDownload,
  } = useReport(reviewId);

  // ─── Loading State ──────────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <Box>
        <Skeleton variant="rectangular" width={300} height={40} sx={{ mb: 1, borderRadius: 1 }} />
        <Skeleton variant="text" width={400} sx={{ mb: 4 }} />
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid size={{ xs: 12, md: 8 }}><Skeleton variant="rounded" height={250} /></Grid>
          <Grid size={{ xs: 12, md: 4 }}><Skeleton variant="rounded" height={250} /></Grid>
        </Grid>
        <Skeleton variant="rounded" height={300} sx={{ mb: 3 }} />
        <Skeleton variant="rounded" height={400} />
      </Box>
    );
  }

  // ─── Error State ────────────────────────────────────────────────────────────
  if (isError || !report) {
    return (
      <Box sx={{ textAlign: 'center', py: 10 }}>
        <ErrorIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
        <Typography variant="h5" fontWeight={700} gutterBottom>
          {t('report.notFound')}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 500, mx: 'auto' }}>
          {isNetworkError ? t('common.apiUnavailable') : (errorMessage || `${t('report.notFoundDesc')} ${reviewId}`)}
        </Typography>
        <Button variant="contained" onClick={() => navigate(ROUTES.HISTORY)} sx={{ borderRadius: '10px' }}>
          {t('report.backToHistory')}
        </Button>
      </Box>
    );
  }

  // ─── Success State ──────────────────────────────────────────────────────────
  return (
    <Box>
      <PageHeader
        title={t('report.pageTitle')}
        subtitle={t('report.pageSubtitle')}
        breadcrumbs={[
          { label: t('navigation.dashboard'), href: ROUTES.DASHBOARD },
          { label: t('navigation.reviewHistory'), href: ROUTES.HISTORY },
          { label: t('navigation.reportDetail') },
        ]}
      />

      <Stack spacing={4}>
        {/* Top Section: Summary & Score */}
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 8, lg: 9 }}>
            <ReportSummary meta={report.meta} />
          </Grid>
          <Grid size={{ xs: 12, md: 4, lg: 3 }}>
            <OverallScore score={report.overallScore} description={report.meta.architectureName} />
          </Grid>
        </Grid>

        {/* Middle Section: Overview & AI Summary */}
        <AIAnalysisSummary summary={report.aiSummary} />
        <ArchitectureOverview meta={report.meta} />
        <AwsServicesList services={report.detectedServices} />

        {/* Well-Architected Pillars */}
        <WellArchitectedSection pillars={report.pillars} />

        {/* Recommendations */}
        <RecommendationList recommendations={report.recommendations} />

        {/* Bottom Section: Risks & Best Practices */}
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <RiskSummary risks={report.risks} />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <BestPractices bestPractices={report.bestPractices} />
          </Grid>
        </Grid>

        {/* Action Buttons */}
        <Box sx={{ pt: 2, pb: 4 }}>
          <ReportActions
            onDownload={() => handleDownload(reviewId)}
            isDownloading={isDownloading}
          />
        </Box>
      </Stack>
    </Box>
  );
};

export default ReportPage;
