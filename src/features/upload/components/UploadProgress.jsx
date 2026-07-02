import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import { UPLOAD_STATUS } from '../constants/uploadConfig';
import { useLanguage } from '../../../contexts/LanguageContext';



const STATUS_COLORS = {
  [UPLOAD_STATUS.IDLE]: 'primary',
  [UPLOAD_STATUS.READY]: 'primary',
  [UPLOAD_STATUS.UPLOADING]: 'primary',
  [UPLOAD_STATUS.COMPLETED]: 'success',
  [UPLOAD_STATUS.FAILED]: 'error',
};

/**
 * UploadProgress
 * Shows a labelled LinearProgress bar.
 * Stateless — accepts status and progress (0–100) as props.
 */
const UploadProgress = ({ status, progress }) => {
  const { t } = useLanguage();
  const isVisible = status !== UPLOAD_STATUS.IDLE;
  if (!isVisible) return null;

  const isIndeterminate = status === UPLOAD_STATUS.READY;
  const color = STATUS_COLORS[status] || 'primary';
  const STATUS_LABELS = {
    [UPLOAD_STATUS.IDLE]: t('upload.waitingForFile') || 'Waiting for file…',
    [UPLOAD_STATUS.READY]: t('upload.readyToUpload'),
    [UPLOAD_STATUS.UPLOADING]: t('upload.uploadingTitle'),
    [UPLOAD_STATUS.COMPLETED]: t('common.completed'),
    [UPLOAD_STATUS.FAILED]: t('common.failed'),
  };
  const label = STATUS_LABELS[status] || '';

  return (
    <Box aria-label="Upload progress" role="status" aria-live="polite">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
        <Typography variant="body2" fontWeight={600} color={`${color}.main`}>
          {label}
        </Typography>
        {status === UPLOAD_STATUS.UPLOADING && (
          <Typography variant="body2" fontWeight={700} color="text.secondary">
            {progress}%
          </Typography>
        )}
        {status === UPLOAD_STATUS.COMPLETED && (
          <Typography variant="body2" fontWeight={700} color="success.main">
            100%
          </Typography>
        )}
      </Box>

      <LinearProgress
        variant={isIndeterminate ? 'indeterminate' : 'determinate'}
        value={status === UPLOAD_STATUS.COMPLETED ? 100 : progress}
        color={color}
        sx={{ borderRadius: 1, height: 8 }}
        aria-label={`Upload progress: ${progress}%`}
      />
    </Box>
  );
};

export default UploadProgress;
