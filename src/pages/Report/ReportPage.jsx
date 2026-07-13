import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import ErrorIcon from '@mui/icons-material/Error';
import { alpha } from '@mui/material/styles';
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
import CostEstimate from '../../features/report/components/CostEstimate';
import FindingsList from '../../features/report/components/FindingsList';
import ReportFiles from '../../features/report/components/ReportFiles';
import useReport from '../../features/report/hooks/useReport';
import { ROUTES } from '../../constants/routes';
import { useNavigate, useParams } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';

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

  if (isLoading) {
    return (
      <PageShell>
        <Box sx={{ py: { xs: 2, md: 3 } }}>
          <Skeleton variant="text" width={300} height={56} sx={{ borderRadius: 2 }} />
          <Skeleton variant="text" width="min(420px, 90%)" sx={{ mb: 3 }} />

          <Grid container spacing={2.5} sx={{ mb: 2.5 }}>
            <Grid size={{ xs: 12, md: 8 }}>
              <Skeleton variant="rounded" height={260} sx={{ borderRadius: 4 }} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Skeleton variant="rounded" height={260} sx={{ borderRadius: 4 }} />
            </Grid>
          </Grid>

          <Stack spacing={2.5}>
            <Skeleton variant="rounded" height={280} sx={{ borderRadius: 4 }} />
            <Skeleton variant="rounded" height={360} sx={{ borderRadius: 4 }} />
          </Stack>
        </Box>
      </PageShell>
    );
  }

  if (isError || !report) {
    return (
      <PageShell>
        <Box sx={errorCardSx}>
          <Box sx={errorIconSx}>
            <ErrorIcon sx={{ fontSize: 44 }} />
          </Box>
          <Typography variant="h5" sx={{ fontWeight: 850, color: 'text.primary', mb: 1 }}>
            {t('report.notFound')}
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: 'text.secondary', mb: 3.5, maxWidth: 560, lineHeight: 1.75 }}
          >
            {isNetworkError
              ? t('common.apiUnavailable')
              : errorMessage || `${t('report.notFoundDesc')} ${reviewId}`}
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate(ROUTES.HISTORY)}
            sx={{ minHeight: 44, px: 3.5, borderRadius: 3, fontWeight: 800, textTransform: 'none' }}
          >
            {t('report.backToHistory')}
          </Button>
        </Box>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <PageHeader
        title={t('report.pageTitle')}
        subtitle={t('report.pageSubtitle')}
        breadcrumbs={[
          { label: t('navigation.dashboard'), href: ROUTES.DASHBOARD },
          { label: t('navigation.reviewHistory'), href: ROUTES.HISTORY },
          { label: t('navigation.reportDetail') },
        ]}
      />

      <Stack spacing={{ xs: 2.25, md: 3 }}>
        <Grid container spacing={2.5} alignItems="stretch">
          <Grid size={{ xs: 12, md: 8, lg: 9 }}>
            <Box sx={{ height: '100%' }}>
              <ReportSummary meta={report.meta} />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 4, lg: 3 }}>
            <Box sx={{ height: '100%' }}>
              <OverallScore
                score={report.overallScore}
                description={report.meta.architectureName}
              />
            </Box>
          </Grid>
        </Grid>

        <AIAnalysisSummary summary={report.aiSummary} />

        <Grid container spacing={2.5} alignItems="stretch">
          <Grid size={{ xs: 12, lg: 7 }}>
            <ArchitectureOverview meta={report.meta} />
          </Grid>
          <Grid size={{ xs: 12, lg: 5 }}>
            <AwsServicesList services={report.detectedServices} />
          </Grid>
        </Grid>
        
        <CostEstimate costEstimate={report.costEstimate} />

        <WellArchitectedSection pillars={report.pillars} />
        
        <FindingsList findingsList={report.findingsList} />

        <RecommendationList recommendations={report.recommendations} />

        <Grid container spacing={2.5} alignItems="stretch">
          <Grid size={{ xs: 12, md: 6 }}>
            <RiskSummary risks={report.risks} />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <BestPractices bestPractices={report.bestPractices} />
          </Grid>
        </Grid>
        
        <ReportFiles reportFiles={report.reportFiles} />

        <Box sx={actionsSurfaceSx}>
          <ReportActions
            onDownload={() => {
              const pdfUrl = report?.reportFiles?.reportUrl;
              if (pdfUrl) {
                window.open(pdfUrl, "_blank", "noopener,noreferrer");
              } else {
                console.warn("PDF download URL is not available.");
              }
            }}
            isDownloading={isDownloading}
            pdfUrl={report?.reportFiles?.reportUrl}
          />
        </Box>
      </Stack>
    </PageShell>
  );
};

const PageShell = ({ children }) => (
  <Box sx={pageRootSx}>
    <Box sx={pageContainerSx}>
      <Box sx={themeScopeSx}>{children}</Box>
    </Box>
  </Box>
);

const pageRootSx = {
  minHeight: '100vh',
  pb: { xs: 4, md: 6 },
  bgcolor: 'background.default',
  color: 'text.primary',
  backgroundImage: (theme) =>
    `radial-gradient(circle at 4% 0%, ${alpha(
      theme.palette.primary.main,
      theme.palette.mode === 'dark' ? 0.14 : 0.075
    )} 0%, transparent 29%), radial-gradient(circle at 100% 18%, ${alpha(
      theme.palette.info.main,
      theme.palette.mode === 'dark' ? 0.09 : 0.05
    )} 0%, transparent 26%)`,
};

const pageContainerSx = {
  width: '100%',
  maxWidth: 1440,
  mx: 'auto',
  px: { xs: 2, sm: 3, md: 4 },
};

const errorCardSx = {
  maxWidth: 720,
  minHeight: 420,
  mx: 'auto',
  my: { xs: 4, md: 8 },
  px: { xs: 3, sm: 5 },
  py: { xs: 5, sm: 7 },
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  bgcolor: 'background.paper',
  border: '1px solid',
  borderColor: 'divider',
  borderRadius: 5,
  boxShadow: (theme) =>
    theme.palette.mode === 'dark'
      ? '0 28px 85px rgba(0, 0, 0, 0.38)'
      : '0 28px 85px rgba(15, 23, 42, 0.11)',
};

const errorIconSx = {
  width: 82,
  height: 82,
  mb: 2.5,
  display: 'grid',
  placeItems: 'center',
  color: 'error.main',
  bgcolor: (theme) => alpha(theme.palette.error.main, 0.12),
  borderRadius: '24px',
};

const actionsSurfaceSx = {
  p: { xs: 1.5, sm: 2 },
  mb: 2,
  bgcolor: 'background.paper',
  border: '1px solid',
  borderColor: 'divider',
  borderRadius: 4,
  boxShadow: (theme) =>
    theme.palette.mode === 'dark'
      ? '0 16px 46px rgba(0, 0, 0, 0.24)'
      : '0 16px 46px rgba(15, 23, 42, 0.07)',
};

const themeScopeSx = {
  color: 'text.primary',
  '& .MuiPaper-root, & .MuiCard-root': {
    backgroundImage: 'none !important',
    bgcolor: (theme) => `${theme.palette.background.paper} !important`,
    color: (theme) => `${theme.palette.text.primary} !important`,
    border: '1px solid',
    borderColor: (theme) => `${theme.palette.divider} !important`,
    borderRadius: '18px !important',
    boxShadow: (theme) =>
      theme.palette.mode === 'dark'
        ? '0 18px 54px rgba(0, 0, 0, 0.26)'
        : '0 18px 54px rgba(15, 23, 42, 0.07)',
  },
  '& h1, & h2, & h3, & h4, & h5, & h6, & p': {
    color: (theme) => `${theme.palette.text.primary} !important`,
  },
  '& .MuiTypography-root:not(.MuiTypography-colorSuccess):not(.MuiTypography-colorError):not(.MuiTypography-colorWarning):not(.MuiTypography-colorInfo):not(.MuiTypography-colorPrimary):not(.MuiTypography-colorSecondary):not(.MuiTypography-colorTextSecondary)': {
    color: (theme) => `${theme.palette.text.primary} !important`,
  },
  '& .MuiTypography-colorTextSecondary': {
    color: (theme) => `${theme.palette.text.secondary} !important`,
  },
  '& .MuiBreadcrumbs-root, & .MuiBreadcrumbs-root a': {
    color: (theme) => `${theme.palette.text.secondary} !important`,
  },
  '& .MuiBreadcrumbs-separator': {
    color: (theme) => `${theme.palette.text.disabled} !important`,
  },
  '& .MuiButton-root': {
    borderRadius: '12px',
    textTransform: 'none',
    fontWeight: 750,
  },
  '& .MuiChip-root': { fontWeight: 700 },
  '& .MuiDivider-root': { borderColor: (theme) => `${theme.palette.divider} !important` },
  '& .MuiTableCell-root': {
    color: (theme) => `${theme.palette.text.primary} !important`,
    borderColor: (theme) => `${theme.palette.divider} !important`,
  },
};

export default ReportPage;
