import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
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
import {
  ROUTES,
  buildReportRoute,
} from '../../constants/routes';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';

const reviewProgressBodyFont =
  '"Inter", "Segoe UI Variable Text", "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif';

const reviewProgressDisplayFont =
  '"Manrope", "Segoe UI Variable Display", "Segoe UI", "Inter", "Roboto", sans-serif';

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
  const reviewId = review?.reviewId || review?.id;

  return (
    <Box sx={pageRootSx}>
      <Box sx={pageContainerSx}>
        <Box sx={themeScopeSx}>
          <PageHeader
            title={t('progress.pageTitle')}
            subtitle={t('progress.pageSubtitle')}
            breadcrumbs={[
              {
                label: t('common.home') || 'Home',
                href: ROUTES.DASHBOARD,
              },
              {
                label:
                  t('navigation.reviewProgress') ||
                  'Review Progress',
              },
            ]}
          />

          <Stack spacing={{ xs: 2.25, md: 3 }}>
            <CurrentStatusCard
              currentStep={currentStep}
              isCompleted={isCompleted}
              isFailed={isFailed}
            />

            {isCompleted && (
              <Alert
                icon={
                  <CheckCircleIcon fontSize="inherit" />
                }
                severity="success"
                sx={successAlertSx}
                action={
                  <Button
                    color="success"
                    size="small"
                    startIcon={<AssessmentIcon />}
                    onClick={() =>
                      navigate(buildReportRoute(reviewId))
                    }
                    sx={{
                      fontWeight: 800,
                      fontFamily:
                        reviewProgressDisplayFont,
                      letterSpacing: '-0.01em',
                      textTransform: 'none',
                    }}
                  >
                    {t('common.viewReport')}
                  </Button>
                }
              >
                <Typography
                  variant="body2"
                  fontWeight={800}
                >
                  {t('progress.stepCompleted')}
                </Typography>

                <Typography
                  variant="caption"
                  sx={{
                    color: 'inherit',
                    opacity: 0.82,
                  }}
                >
                  {t('progress.reportReady') ||
                    'Report is ready. Review ID:'}{' '}
                  {reviewId}
                </Typography>
              </Alert>
            )}

            {isFailed && (
              <Alert
                severity="error"
                sx={errorAlertSx}
                action={
                  <Box
                    sx={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 1,
                    }}
                  >
                    <Button
                      color="error"
                      size="small"
                      startIcon={<ReplayIcon />}
                      onClick={handleRefresh}
                      sx={{
                        fontWeight: 800,
                        fontFamily:
                          reviewProgressDisplayFont,
                        letterSpacing: '-0.01em',
                        textTransform: 'none',
                      }}
                    >
                      {t('common.retry') || 'Retry'}
                    </Button>

                    <Button
                      color="inherit"
                      size="small"
                      startIcon={<CloudUploadIcon />}
                      onClick={() =>
                        navigate(ROUTES.UPLOAD)
                      }
                      sx={{
                        fontWeight: 800,
                        fontFamily:
                          reviewProgressDisplayFont,
                        letterSpacing: '-0.01em',
                        textTransform: 'none',
                      }}
                    >
                      {t('dashboard.uploadNewDiagram') ||
                        'Re-upload'}
                    </Button>
                  </Box>
                }
              >
                <Typography
                  variant="body2"
                  fontWeight={800}
                >
                  {t('common.failed')}
                </Typography>

                <Typography
                  variant="caption"
                  sx={{
                    color: 'inherit',
                    opacity: 0.84,
                  }}
                >
                  {isNetworkError
                    ? t('common.apiUnavailable')
                    : apiError ||
                      `${t('progress.errorAt') ||
                        'An error occurred at:'} ${
                        t(currentStep?.titleKey) ||
                        currentStep?.title
                      }. ${
                        t('progress.pleaseRetry') ||
                        'Please retry or contact support.'
                      }`}
                </Typography>
              </Alert>
            )}

            <Grid
              container
              spacing={2.5}
              alignItems="stretch"
            >
              <Grid size={{ xs: 12, md: 5 }}>
                <Box sx={{ height: '100%' }}>
                  <ReviewProgressCard
                    progressPercent={progressPercent}
                    currentStep={currentStep}
                    elapsedTime={elapsedTime}
                    isCompleted={isCompleted}
                    isFailed={isFailed}
                  />
                </Box>
              </Grid>

              <Grid size={{ xs: 12, md: 7 }}>
                <Box sx={{ height: '100%' }}>
                  <ReviewInfoCard
                    review={review}
                    isCompleted={isCompleted}
                    isFailed={isFailed}
                  />
                </Box>
              </Grid>
            </Grid>

            <WorkflowTimeline
              steps={steps}
              stepStatuses={stepStatuses}
            />

            <Box sx={actionsSurfaceSx}>
              <ReviewActions
                reviewId={reviewId}
                isCompleted={isCompleted}
                isFailed={isFailed}
                isProcessing={isProcessing}
                onRefresh={handleRefresh}
                onCancel={handleCancel}
              />
            </Box>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};

const pageRootSx = {
  minHeight: '100vh',

  pb: {
    xs: 4,
    md: 6,
  },

  bgcolor: 'background.default',
  color: 'text.primary',
  fontFamily: reviewProgressBodyFont,
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale',
  textRendering: 'optimizeLegibility',

  backgroundImage: (theme) =>
    `radial-gradient(circle at 0% 0%, ${alpha(
      theme.palette.info.main,
      theme.palette.mode === 'dark' ? 0.13 : 0.07
    )} 0%, transparent 30%),
    radial-gradient(circle at 100% 12%, ${alpha(
      theme.palette.primary.main,
      theme.palette.mode === 'dark' ? 0.1 : 0.055
    )} 0%, transparent 27%)`,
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

const successAlertSx = {
  borderRadius: 4,
  border: '1px solid',
  borderColor: 'success.main',

  bgcolor: (theme) =>
    alpha(
      theme.palette.success.main,
      theme.palette.mode === 'dark' ? 0.12 : 0.08
    ),

  color: (theme) =>
    theme.palette.mode === 'dark'
      ? theme.palette.success.light
      : theme.palette.success.dark,

  alignItems: 'center',
  fontFamily: reviewProgressBodyFont,

  '& .MuiAlert-icon': {
    color: 'success.main',
  },

  '& .MuiAlert-message': {
    fontFamily: reviewProgressBodyFont,
  },

  '& .MuiAlert-action': {
    alignItems: 'center',
  },

  '& .MuiButton-root': {
    color: (theme) =>
      `${theme.palette.mode === 'dark'
        ? theme.palette.success.light
        : theme.palette.success.dark} !important`,
  },
};

const errorAlertSx = {
  borderRadius: 4,
  border: '1px solid',
  borderColor: 'error.main',

  bgcolor: (theme) =>
    alpha(
      theme.palette.error.main,
      theme.palette.mode === 'dark' ? 0.12 : 0.075
    ),

  color: (theme) =>
    theme.palette.mode === 'dark'
      ? theme.palette.error.light
      : theme.palette.error.dark,

  alignItems: 'center',
  fontFamily: reviewProgressBodyFont,

  '& .MuiAlert-icon': {
    color: 'error.main',
  },

  '& .MuiAlert-message': {
    fontFamily: reviewProgressBodyFont,
  },

  '& .MuiAlert-action': {
    alignItems: 'center',
  },

  '& .MuiButton-root': {
    color: (theme) =>
      `${theme.palette.mode === 'dark'
        ? theme.palette.error.light
        : theme.palette.error.dark} !important`,
  },
};

const actionsSurfaceSx = {
  p: {
    xs: 1.5,
    sm: 2,
  },

  bgcolor: 'background.paper',
  color: 'text.primary',

  border: '1px solid',
  borderColor: 'divider',
  borderRadius: 4,

  boxShadow: (theme) =>
    theme.palette.mode === 'dark'
      ? '0 16px 48px rgba(0, 0, 0, 0.25)'
      : '0 16px 48px rgba(15, 23, 42, 0.07)',
};

const themeScopeSx = {
  color: 'text.primary',
  fontFamily: reviewProgressBodyFont,

  /* Đồng bộ font nội dung */
  '& .MuiTypography-body1, & .MuiTypography-body2, & .MuiTypography-caption, & .MuiLink-root, & .MuiBreadcrumbs-root, & .MuiInputBase-root, & .MuiFormLabel-root, & .MuiChip-root, & .MuiStepLabel-label, & .MuiTimelineContent-root, & p, & span, & a, & input, & textarea, & label':
    {
      fontFamily:
        `${reviewProgressBodyFont} !important`,
      fontFeatureSettings:
        '"kern" 1, "liga" 1, "calt" 1',
    },

  /* Đồng bộ font tiêu đề và nút */
  '& h1, & h2, & h3, & h4, & h5, & h6, & .MuiTypography-h1, & .MuiTypography-h2, & .MuiTypography-h3, & .MuiTypography-h4, & .MuiTypography-h5, & .MuiTypography-h6, & .MuiButton-root, & .MuiCardHeader-title':
    {
      fontFamily:
        `${reviewProgressDisplayFont} !important`,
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

  '& h1, & h2, & .MuiTypography-h1, & .MuiTypography-h2':
    {
      fontWeight: '800 !important',
      letterSpacing: '-0.035em',
      lineHeight: 1.16,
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

    borderRadius: '18px !important',

    boxShadow: (theme) =>
      theme.palette.mode === 'dark'
        ? '0 18px 54px rgba(0, 0, 0, 0.26)'
        : '0 18px 54px rgba(15, 23, 42, 0.07)',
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

  '& .MuiTypography-body1': {
    letterSpacing: '-0.005em',
    lineHeight: 1.65,
  },

  /* Tiêu đề/label HTML thường */
  '& h1, & h2, & h3, & h4, & h5, & h6, & label': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
  },

  '& h3, & h4, & h5, & h6, & .MuiTypography-h3, & .MuiTypography-h4, & .MuiTypography-h5, & .MuiTypography-h6':
    {
      fontWeight: '750 !important',
      letterSpacing: '-0.025em',
      lineHeight: 1.22,
    },

  '& p': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
  },

  /* List/Card title */
  '& .MuiListItemText-primary, & .MuiCardHeader-title': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
    fontFamily:
      `${reviewProgressDisplayFont} !important`,
    fontWeight: '750 !important',
    letterSpacing: '-0.018em',
  },

  '& .MuiListItemText-secondary, & .MuiCardHeader-subheader': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
    fontFamily:
      `${reviewProgressBodyFont} !important`,
  },

  /* Alert giữ màu riêng */
  '& .MuiAlert-root': {
    backgroundImage: 'none !important',
    fontFamily: reviewProgressBodyFont,
  },

  '& .MuiAlert-root .MuiTypography-root': {
    color: 'inherit !important',
  },

  '& .MuiAlert-root .MuiTypography-body2': {
    fontFamily:
      `${reviewProgressDisplayFont} !important`,
    letterSpacing: '-0.01em',
  },

  '& .MuiAlert-root .MuiTypography-caption': {
    fontFamily:
      `${reviewProgressBodyFont} !important`,
  },

  /* Button */
  '& .MuiButton-root': {
    minHeight: 42,
    borderRadius: '12px',
    textTransform: 'none',
    fontWeight: 750,
    fontFamily:
      `${reviewProgressDisplayFont} !important`,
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

  /* Divider */
  '& .MuiDivider-root': {
    borderColor: (theme) =>
      `${theme.palette.divider} !important`,
  },

  /* Progress */
  '& .MuiLinearProgress-root': {
    bgcolor: (theme) =>
      `${theme.palette.action.hover} !important`,
  },

  '& .MuiLinearProgress-bar': {
    borderRadius: 99,
  },

  /* Stepper/Timeline */
  '& .MuiStepLabel-label': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
    fontFamily:
      `${reviewProgressBodyFont} !important`,
    letterSpacing: '-0.004em',
  },

  '& .MuiStepLabel-label.Mui-active, & .MuiStepLabel-label.Mui-completed':
    {
      color: (theme) =>
        `${theme.palette.text.primary} !important`,
      fontFamily:
        `${reviewProgressDisplayFont} !important`,
      fontWeight: '700 !important',
      letterSpacing: '-0.012em',
    },

  '& .MuiStepIcon-root': {
    color: (theme) =>
      `${theme.palette.action.disabled} !important`,
  },

  '& .MuiStepIcon-root.Mui-active': {
    color: (theme) =>
      `${theme.palette.primary.main} !important`,
  },

  '& .MuiStepIcon-root.Mui-completed': {
    color: (theme) =>
      `${theme.palette.success.main} !important`,
  },

  '& .MuiStepIcon-text': {
    fill: (theme) =>
      `${theme.palette.primary.contrastText} !important`,
    fontFamily:
      `${reviewProgressDisplayFont} !important`,
    fontWeight: '700 !important',
  },

  '& .MuiStepConnector-line': {
    borderColor: (theme) =>
      `${theme.palette.divider} !important`,
  },

  /* Timeline Lab */
  '& .MuiTimelineContent-root': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
    fontFamily:
      `${reviewProgressBodyFont} !important`,
  },

  '& .MuiTimelineContent-root .MuiTypography-h6, & .MuiTimelineContent-root .MuiTypography-subtitle1, & .MuiTimelineContent-root .MuiTypography-subtitle2':
    {
      fontFamily:
        `${reviewProgressDisplayFont} !important`,
      fontWeight: '700 !important',
      letterSpacing: '-0.016em',
    },

  '& .MuiTimelineDot-root': {
    borderColor: (theme) =>
      `${theme.palette.divider} !important`,
  },

  '& .MuiTimelineConnector-root': {
    bgcolor: (theme) =>
      `${theme.palette.divider} !important`,
  },

  /* Chip/Badge */
  '& .MuiChip-root': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,

    borderColor: (theme) =>
      `${theme.palette.divider} !important`,

    fontFamily:
      `${reviewProgressBodyFont} !important`,
    fontWeight: 700,
    letterSpacing: '-0.004em',
  },

  '& .MuiChip-label': {
    color: 'inherit !important',
  },

  '& .MuiBadge-badge': {
    color: (theme) =>
      `${theme.palette.primary.contrastText} !important`,
    fontFamily:
      `${reviewProgressDisplayFont} !important`,
    fontWeight: '700 !important',
  },

  /* Input nếu ReviewActions có form */
  '& .MuiInputBase-root': {
    bgcolor: 'background.paper',
    color: 'text.primary',
    borderRadius: '12px',
    fontFamily: reviewProgressBodyFont,
  },

  '& .MuiInputBase-input': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
    fontFamily:
      `${reviewProgressBodyFont} !important`,
  },

  '& .MuiInputBase-input::placeholder': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
    opacity: 1,
  },

  '& .MuiInputLabel-root, & .MuiFormLabel-root': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
    fontFamily:
      `${reviewProgressBodyFont} !important`,
  },

  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: (theme) =>
      `${theme.palette.divider} !important`,
  },

  /* Tooltip */
  '& .MuiTooltip-tooltip': {
    bgcolor: (theme) =>
      `${theme.palette.grey[900]} !important`,
    color: '#FFFFFF !important',
    fontFamily:
      `${reviewProgressBodyFont} !important`,
    letterSpacing: '-0.004em',
  },
};

export default ReviewProgressPage;
