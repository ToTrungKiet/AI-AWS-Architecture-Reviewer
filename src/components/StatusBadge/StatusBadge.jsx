/**
 * StatusBadge Component
 * Displays a colored chip for review processing status.
 * Translates status labels using the current language context.
 */

import Chip from '@mui/material/Chip';
import { useLanguage } from '../../contexts/LanguageContext';

const STATUS_CONFIG = {
  // UPPERCASE variants (normalized by historyService)
  WAITING:           { color: 'default',   tKey: 'status.waiting' },
  UPLOADING:         { color: 'info',      tKey: 'status.uploading' },
  UPLOADED:          { color: 'info',      tKey: 'status.uploaded' },
  PROCESSING:        { color: 'info',      tKey: 'status.processing' },
  EXTRACTING:        { color: 'warning',   tKey: 'status.extracting' },
  COST_ESTIMATING:   { color: 'warning',   tKey: 'status.costEstimating' },
  ANALYZING:         { color: 'primary',   tKey: 'status.analyzing' },
  ANALYZED:          { color: 'secondary', tKey: 'status.analyzed' },
  GENERATING_REPORT: { color: 'secondary', tKey: 'status.generatingReport' },
  REPORT_GENERATED:  { color: 'success',   tKey: 'status.reportGenerated' },
  COMPLETED:         { color: 'success',   tKey: 'status.completed' },
  FAILED:            { color: 'error',     tKey: 'status.failed' },
  // lowercase variants (from step statuses and direct API responses)
  waiting:           { color: 'default',   tKey: 'status.waiting' },
  uploading:         { color: 'info',      tKey: 'status.uploading' },
  uploaded:          { color: 'info',      tKey: 'status.uploaded' },
  processing:        { color: 'info',      tKey: 'status.processing' },
  extracting:        { color: 'warning',   tKey: 'status.extracting' },
  cost_estimating:   { color: 'warning',   tKey: 'status.costEstimating' },
  analyzing:         { color: 'primary',   tKey: 'status.analyzing' },
  analyzed:          { color: 'secondary', tKey: 'status.analyzed' },
  generating_report: { color: 'secondary', tKey: 'status.generatingReport' },
  report_generated:  { color: 'success',   tKey: 'status.reportGenerated' },
  completed:         { color: 'success',   tKey: 'status.completed' },
  failed:            { color: 'error',     tKey: 'status.failed' },
  // Alias
  running:           { color: 'primary',   tKey: 'status.running' },
};

/**
 * @param {object} props
 * @param {string} props.status
 * @param {'small' | 'medium'} [props.size='small']
 */
const StatusBadge = ({ status, size = 'small' }) => {
  const { t } = useLanguage();
  if (!status) {
    return (
      <Chip
        label="Unknown"
        color="default"
        size={size}
        sx={{ fontWeight: 600, borderRadius: 2 }}
      />
    );
  }
  const config = STATUS_CONFIG[status];

  const label = config ? t(config.tKey) || config.tKey : String(status);
  const color = config ? config.color : 'default';

  return (
    <Chip
      label={label}
      color={color}
      size={size}
      sx={{ fontWeight: 600, borderRadius: 2 }}
    />
  );
};

export default StatusBadge;
