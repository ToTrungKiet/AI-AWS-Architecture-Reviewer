/**
 * StatusBadge Component
 * Displays a colored chip for review processing status.
 * Translates status labels using the current language context.
 */

import Chip from '@mui/material/Chip';
import { useLanguage } from '../../contexts/LanguageContext';

const STATUS_CONFIG = {
  WAITING:    { color: 'default',   tKey: 'status.waiting' },
  UPLOADING:  { color: 'info',      tKey: 'status.uploading' },
  EXTRACTING: { color: 'warning',   tKey: 'status.extracting' },
  ANALYZING:  { color: 'primary',   tKey: 'status.analyzing' },
  GENERATING: { color: 'secondary', tKey: 'status.generating' },
  COMPLETED:  { color: 'success',   tKey: 'status.completed' },
  FAILED:     { color: 'error',     tKey: 'status.failed' },
  // lowercase variants (from step statuses)
  waiting:    { color: 'default',   tKey: 'status.waiting' },
  running:    { color: 'primary',   tKey: 'status.running' },
  completed:  { color: 'success',   tKey: 'status.completed' },
  failed:     { color: 'error',     tKey: 'status.failed' },
  analyzing:  { color: 'primary',   tKey: 'status.analyzing' },
};

/**
 * @param {object} props
 * @param {string} props.status
 * @param {'small' | 'medium'} [props.size='small']
 */
const StatusBadge = ({ status, size = 'small' }) => {
  const { t } = useLanguage();
  const config = STATUS_CONFIG[status];

  const label = config ? t(config.tKey) : status;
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
