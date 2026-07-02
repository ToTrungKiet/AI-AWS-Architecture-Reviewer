import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import ErrorIcon from '@mui/icons-material/Error';
import CircularProgress from '@mui/material/CircularProgress';
import { STEP_STATUS } from '../constants/workflowData';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * Status icon + color config for each step state.
 * Labels are resolved via t() at render time.
 */
const STATE_CONFIG = {
  [STEP_STATUS.COMPLETED]: {
    icon: <CheckCircleIcon sx={{ fontSize: 22 }} />,
    color: 'success.main',
    chipColor: 'success',
    tKey: 'status.completed',
  },
  [STEP_STATUS.RUNNING]: {
    icon: <CircularProgress size={20} thickness={5} color="primary" />,
    color: 'primary.main',
    chipColor: 'primary',
    tKey: 'status.running',
  },
  [STEP_STATUS.FAILED]: {
    icon: <ErrorIcon sx={{ fontSize: 22 }} />,
    color: 'error.main',
    chipColor: 'error',
    tKey: 'status.failed',
  },
  [STEP_STATUS.WAITING]: {
    icon: <RadioButtonUncheckedIcon sx={{ fontSize: 22 }} />,
    color: 'text.disabled',
    chipColor: 'default',
    tKey: 'status.waiting',
  },
};

/**
 * TimelineStep
 * Renders a single step row in the workflow timeline.
 * Stateless — receives all state as props.
 *
 * @param {object} props
 * @param {object} props.step       — step data object from WORKFLOW_STEPS
 * @param {string} props.status     — STEP_STATUS value
 * @param {boolean} props.isLast    — suppress connector line on final step
 * @param {number} props.index      — step number (1-based display)
 */
const TimelineStep = ({ step, status, isLast, index }) => {
  const { t } = useLanguage();
  const cfg = STATE_CONFIG[status] || STATE_CONFIG[STEP_STATUS.WAITING];
  const isActive = status === STEP_STATUS.RUNNING;
  const chipLabel = t(cfg.tKey);

  const inProgressText = t('progress.inProgress') || 'In progress…';

  return (
    <Box
      sx={{ display: 'flex', gap: 2, position: 'relative' }}
      aria-label={`Step ${index}: ${step.title} — ${chipLabel}`}
    >
      {/* ─── Left column: icon + connector line ─────────────────────────── */}
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: isActive ? 'primary.main' : status === STEP_STATUS.COMPLETED ? 'success.main' : 'action.hover',
            color: (isActive || status === STEP_STATUS.COMPLETED) ? '#fff' : cfg.color,
            boxShadow: isActive ? '0 0 0 4px rgba(255,153,0,0.15)' : 'none',
            transition: 'all 0.3s ease',
            animation: isActive ? 'pulse 2s infinite' : 'none',
            '@keyframes pulse': {
              '0%': { boxShadow: '0 0 0 0 rgba(255,153,0,0.3)' },
              '70%': { boxShadow: '0 0 0 8px rgba(255,153,0,0)' },
              '100%': { boxShadow: '0 0 0 0 rgba(255,153,0,0)' },
            },
          }}
        >
          {cfg.icon}
        </Box>

        {/* Connector line */}
        {!isLast && (
          <Box
            sx={{
              width: 2,
              flexGrow: 1,
              minHeight: 32,
              bgcolor: status === STEP_STATUS.COMPLETED ? 'success.main' : 'divider',
              my: 0.5,
              transition: 'background-color 0.5s ease',
            }}
          />
        )}
      </Box>

      {/* ─── Right column: text content ──────────────────────────────────── */}
      <Box sx={{ pb: isLast ? 0 : 3, flexGrow: 1, minWidth: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap', mb: 0.5 }}>
          <Typography
            variant="body1"
            fontWeight={isActive ? 700 : 500}
            color={isActive ? 'primary.main' : status === STEP_STATUS.COMPLETED ? 'text.primary' : 'text.disabled'}
          >
            {t(step.titleKey) || step.title}
          </Typography>

          <Chip
            label={chipLabel}
            color={cfg.chipColor}
            size="small"
            sx={{ fontWeight: 600, borderRadius: 1, height: 20, fontSize: '0.7rem' }}
          />

          <Typography variant="caption" color="text.disabled" sx={{ ml: 'auto', flexShrink: 0 }}>
            {status === STEP_STATUS.COMPLETED ? '✓' : status === STEP_STATUS.RUNNING ? inProgressText : '—'}
          </Typography>
        </Box>

        <Typography
          variant="caption"
          color={isActive ? 'text.secondary' : 'text.disabled'}
          display="block"
        >
          {t(step.descKey) || step.description}
        </Typography>

        <Typography variant="caption" color="text.disabled" sx={{ fontStyle: 'italic', mt: 0.25 }} display="block">
          {t('progress.service') || 'Service'}: {step.serviceName}
        </Typography>
      </Box>
    </Box>
  );
};

export default TimelineStep;
