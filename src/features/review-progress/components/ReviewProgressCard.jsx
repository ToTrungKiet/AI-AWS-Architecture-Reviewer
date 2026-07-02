import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import CircularProgress from '@mui/material/CircularProgress';

import { useLanguage } from '../../../contexts/LanguageContext';
import { formatEstimatedDuration } from '../../../utils/formatters';

/**
 * ReviewProgressCard
 * Displays overall % completion as both a circular indicator
 * and a linear bar, plus timing metadata.
 */
const ReviewProgressCard = ({ progressPercent, currentStep, elapsedTime, isCompleted, isFailed }) => {
  const { t, currentLanguage } = useLanguage();
  const color = isCompleted ? 'success' : isFailed ? 'error' : 'primary';

  const currentStepTitle = currentStep?.titleKey
    ? t(currentStep.titleKey)
    : currentStep?.title;

  const displayCurrentStep = isCompleted
    ? (t('common.completed') || 'Completed')
    : isFailed
    ? (t('common.failed') || 'Failed')
    : (currentStepTitle || '—');

  return (
    <Card
      sx={{
        borderRadius: 4,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: 'none',
        height: '100%',
      }}
    >
      <CardHeader
        title={
          <Typography variant="h6" fontWeight={600} fontSize="1rem">
            {t('progress.overallProgress') || 'Overall Progress'}
          </Typography>
        }
        sx={{ pb: 0 }}
      />
      <CardContent>
        {/* Circular progress indicator */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
          <Box sx={{ position: 'relative', display: 'inline-flex', flexShrink: 0 }}>
            <CircularProgress
              variant="determinate"
              value={progressPercent}
              size={80}
              thickness={5}
              color={color}
            />
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography variant="body1" fontWeight={700} color={`${color}.main`}>
                {progressPercent}%
              </Typography>
            </Box>
          </Box>

          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {t('progress.currentStep') || 'Current Stage'}
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {displayCurrentStep}
            </Typography>
          </Box>
        </Box>

        {/* Linear bar */}
        <LinearProgress
          variant="determinate"
          value={progressPercent}
          color={color}
          sx={{ borderRadius: 1, height: 8, mb: 3 }}
          aria-label={`Overall review progress: ${progressPercent}%`}
        />

        {/* Timing metadata */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <MetaRow label={t('progress.elapsedTime') || "Elapsed Time"} value={elapsedTime} />
          <MetaRow
            label={t('progress.estimatedRemainingTime') || "Estimated Remaining Time"}
            value={formatEstimatedDuration('~3–5 ' + (currentLanguage === 'vi' ? 'phút' : 'minutes'), currentLanguage)}
          />
          <MetaRow
            label={t('progress.avgProcessingTime') || "Avg. Processing Time"}
            value={currentLanguage === 'vi' ? '4 phút 12 giây' : '4 min 12 sec'}
          />
        </Box>
      </CardContent>
    </Card>
  );
};

const MetaRow = ({ label, value }) => (
  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <Typography variant="body2" color="text.secondary">{label}</Typography>
    <Typography variant="body2" fontWeight={600}>{value}</Typography>
  </Box>
);

export default ReviewProgressCard;
