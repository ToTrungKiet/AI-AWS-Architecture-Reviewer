import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ReplayIcon from '@mui/icons-material/Replay';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import AssessmentIcon from '@mui/icons-material/Assessment';
import PageHeader from '../../components/PageHeader/PageHeader';
import CurrentStatusCard from '../../features/review-progress/components/CurrentStatusCard';
import WorkflowTimeline from '../../features/review-progress/components/WorkflowTimeline';
import ReviewProgressCard from '../../features/review-progress/components/ReviewProgressCard';
import ReviewInfoCard from '../../features/review-progress/components/ReviewInfoCard';
import ReviewActions from '../../features/review-progress/components/ReviewActions';
import useReviewProgress from '../../features/review-progress/hooks/useReviewProgress';
import { ROUTES, buildReportRoute } from '../../constants/routes';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';

/**
 * ReviewProgressPage
 * Thin assembly page — all state comes from useReviewProgress hook.
 *
 * Future API integration:
 *   Modify useReviewProgress to call reviewService.getStatus(reviewId).
 *   This file does NOT need to change.
 */
const ReviewProgressPage = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const {
    steps,
    stepStatuses,
    currentStep,
    progressPercent,
    isCompleted,
    isFailed,
    review,
    elapsedTime,
    apiError,
    isNetworkError,
    handleRefresh,
    handleCancel,
  } = useReviewProgress();

  const isProcessing = !isCompleted && !isFailed;

  return (
    <Box>
      {/* ─── Page Header ───────────────────────────────────────────────────── */}
      <PageHeader
        title={t('progress.pageTitle')}
        subtitle={t('progress.pageSubtitle')}
        breadcrumbs={[
          { label: t('common.home') || 'Home', href: ROUTES.DASHBOARD },
          { label: t('navigation.reviewProgress') || 'Review Progress' },
        ]}
      />

      <Stack spacing={3}>
        {/* ─── Hero status card ─────────────────────────────────────────────── */}
        <CurrentStatusCard
          currentStep={currentStep}
          isCompleted={isCompleted}
          isFailed={isFailed}
        />

        {/* ─── Success banner ───────────────────────────────────────────────── */}
        {isCompleted && (
          <Alert
            icon={<CheckCircleIcon fontSize="inherit" />}
            severity="success"
            sx={{ borderRadius: 2 }}
            action={
              <Button
                color="success"
                size="small"
                startIcon={<AssessmentIcon />}
                onClick={() => navigate(buildReportRoute(review.reviewId || review.id))}
                sx={{ fontWeight: 600, textTransform: 'none' }}
              >
                {t('common.viewReport')}
              </Button>
            }
          >
            <Typography variant="body2" fontWeight={600}>
              {t('progress.stepCompleted')}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {t('progress.reportReady') || 'Report is ready. Review ID:'} {review.reviewId}
            </Typography>
          </Alert>
        )}

        {/* ─── Failure banner ───────────────────────────────────────────────── */}
        {isFailed && (
          <Alert
            severity="error"
            sx={{ borderRadius: 2 }}
            action={
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  color="error"
                  size="small"
                  startIcon={<ReplayIcon />}
                  onClick={handleRefresh}
                  sx={{ fontWeight: 600, textTransform: 'none' }}
                >
                  {t('common.retry') || 'Retry'}
                </Button>
                <Button
                  color="inherit"
                  size="small"
                  startIcon={<CloudUploadIcon />}
                  onClick={() => navigate(ROUTES.UPLOAD)}
                  sx={{ fontWeight: 600, textTransform: 'none' }}
                >
                  {t('dashboard.uploadNewDiagram') || 'Re-upload'}
                </Button>
              </Box>
            }
          >
            <Typography variant="body2" fontWeight={600}>{t('common.failed')}</Typography>
            <Typography variant="caption" color="text.secondary">
              {isNetworkError 
                ? t('common.apiUnavailable') 
                : apiError || `${t('progress.errorAt') || 'An error occurred at:'} ${t(currentStep?.titleKey) || currentStep?.title}. ${t('progress.pleaseRetry') || 'Please retry or contact support.'}`
              }
            </Typography>
          </Alert>
        )}

        {/* ─── Middle section: Progress + Info cards ────────────────────────── */}
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 5 }}>
            <ReviewProgressCard
              progressPercent={progressPercent}
              currentStep={currentStep}
              elapsedTime={elapsedTime}
              isCompleted={isCompleted}
              isFailed={isFailed}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <ReviewInfoCard
              review={review}
              isCompleted={isCompleted}
              isFailed={isFailed}
            />
          </Grid>
        </Grid>

        {/* ─── Workflow timeline ────────────────────────────────────────────── */}
        <WorkflowTimeline steps={steps} stepStatuses={stepStatuses} />

        {/* ─── Action buttons ───────────────────────────────────────────────── */}
        <ReviewActions
          reviewId={review.reviewId || review.id}
          isCompleted={isCompleted}
          isFailed={isFailed}
          isProcessing={isProcessing}
          onRefresh={handleRefresh}
          onCancel={handleCancel}
        />
      </Stack>
    </Box>
  );
};

export default ReviewProgressPage;
