import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * CurrentStatusCard
 * Hero card at the top of the page — shows the active pipeline step
 * with an animated icon and a brief description.
 */
const CurrentStatusCard = ({ currentStep, isCompleted, isFailed }) => {
  const { t } = useLanguage();
  const getStatusChip = () => {
    if (isCompleted) return <Chip label={t('common.completed')} color="success" sx={{ fontWeight: 700 }} />;
    if (isFailed) return <Chip label={t('common.failed')} color="error" sx={{ fontWeight: 700 }} />;
    return <Chip label={t('common.processing')} color="primary" sx={{ fontWeight: 700 }} />;
  };

  const getIcon = () => {
    if (isCompleted) return <CheckCircleIcon sx={{ fontSize: 56, color: 'success.main' }} />;
    if (isFailed) return <ErrorIcon sx={{ fontSize: 56, color: 'error.main' }} />;
    return (
      <Box sx={{ position: 'relative', display: 'inline-flex' }}>
        <CircularProgress size={56} thickness={3} color="primary" />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <AutoAwesomeIcon sx={{ fontSize: 24, color: 'primary.main' }} />
        </Box>
      </Box>
    );
  };

  const getBackground = () => {
    if (isCompleted) return 'linear-gradient(135deg, #064e3b 0%, #065f46 100%)';
    if (isFailed) return 'linear-gradient(135deg, #7f1d1d 0%, #991b1b 100%)';
    return 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)';
  };

  return (
    <Card
      sx={{
        borderRadius: 4,
        background: getBackground(),
        color: '#FFFFFF',
        boxShadow: '0 8px 32px -8px rgba(0,0,0,0.2)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative glow */}
      <Box
        sx={{
          position: 'absolute',
          top: -60,
          right: -60,
          width: 240,
          height: 240,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,153,0,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', flexWrap: 'wrap' }}>
          <Box sx={{ flexShrink: 0 }}>
            {getIcon()}
          </Box>
          <Box sx={{ flexGrow: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1, flexWrap: 'wrap' }}>
              <Typography variant="h5" fontWeight={700}>
                {isCompleted ? t('progress.stepCompleted') : isFailed ? t('common.failed') : t(currentStep?.titleKey) || currentStep?.title}
              </Typography>
              {getStatusChip()}
            </Box>
            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.8)', maxWidth: 560 }}>
              {isCompleted
                ? (t('progress.completeDesc') || 'Your architecture review is complete. The report is ready for download.')
                : isFailed
                ? (t('progress.errorDesc') || 'An error occurred during processing. Please retry or contact support.')
                : t(currentStep?.descKey) || currentStep?.description}
            </Typography>
            {!isCompleted && !isFailed && (
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', mt: 1, display: 'block' }}>
                {t('progress.service') || 'Service'}: {currentStep?.serviceName}
              </Typography>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CurrentStatusCard;
