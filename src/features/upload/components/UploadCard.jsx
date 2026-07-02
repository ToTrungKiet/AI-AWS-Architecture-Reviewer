import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import ReplayIcon from '@mui/icons-material/Replay';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useNavigate } from 'react-router-dom';
import UploadDropZone from './UploadDropZone';
import FilePreview from './FilePreview';
import UploadProgress from './UploadProgress';
import UploadValidation from './UploadValidation';
import UploadActions from './UploadActions';
import { UPLOAD_STATUS, VALIDATION_MESSAGES } from '../constants/uploadConfig';
import { ROUTES } from '../../../constants/routes';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * UploadCard
 * Orchestrates all upload sub-components within a single Card.
 * Receives the full state and callbacks from the useUpload hook.
 */
const UploadCard = ({
  file,
  validationError,
  apiError,
  isNetworkError,
  status,
  progress,
  isUploading,
  isCompleted,
  isFailed,
  canUpload,
  onFileSelect,
  onClear,
  onUpload,
  onRetry,
}) => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const showDropZone = !file && status === UPLOAD_STATUS.IDLE;
  const showPreview = !!file;

  return (
    <Card
      sx={{
        borderRadius: 4,
        boxShadow: '0 4px 24px -8px rgba(0,0,0,0.12)',
        border: '1px solid',
        borderColor: 'divider',
        overflow: 'visible',
      }}
    >
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Stack spacing={3}>

          {/* ─── Instructions Row ────────────────────────────────────────── */}
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: 'action.hover',
              display: 'flex',
              gap: 2,
              alignItems: 'flex-start',
            }}
          >
            <Box>
              <Typography variant="body2" fontWeight={600} gutterBottom>
                {t('upload.supportedFormatsTitle') || 'Supported Formats'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {t('upload.supportedFormatsDesc') || 'PNG, JPG, JPEG, PDF, SVG · Maximum 10 MB per file'}
              </Typography>
            </Box>
          </Box>

          {/* ─── Validation Error ────────────────────────────────────────── */}
          <UploadValidation
            error={validationError}
            onClear={onClear}
          />

          {/* ─── Drop Zone (only when no file selected) ──────────────────── */}
          {showDropZone && (
            <UploadDropZone
              onFileSelect={onFileSelect}
              disabled={isUploading || isCompleted}
            />
          )}

          {/* ─── File Preview (once a file is selected) ──────────────────── */}
          {showPreview && (
            <FilePreview
              file={file}
              status={status}
              onRemove={onClear}
              onReplace={() => document.getElementById('upload-file-input').click()}
            />
          )}

          {/* ─── Replace input (visible only when a file is already shown) ── */}
          {showPreview && !isUploading && !isCompleted && (
            <input
              id="upload-file-input"
              type="file"
              accept=".png,.jpg,.jpeg,.pdf,.svg"
              style={{ display: 'none' }}
              onChange={(e) => {
                const f = e.target.files[0];
                if (f) { onFileSelect(f); e.target.value = ''; }
              }}
              aria-hidden="true"
              tabIndex={-1}
            />
          )}

          {/* ─── Progress Bar ────────────────────────────────────────────── */}
          <UploadProgress status={status} progress={progress} />

          <Divider />

          {/* ─── Success State ───────────────────────────────────────────── */}
          {isCompleted && (
            <Alert
              icon={<CheckCircleIcon fontSize="inherit" />}
              severity="success"
              sx={{ borderRadius: 2 }}
              action={
                <Button
                  color="success"
                  size="small"
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => {}} // Disabled as useUpload handles navigation automatically
                  sx={{ fontWeight: 600, textTransform: 'none', display: 'none' }}
                >
                  {t('upload.continueToProgress') || 'Continue to Review Progress'}
                </Button>
              }
            >
              <Typography variant="body2" fontWeight={600}>
                {t('upload.uploadCompleted') || 'Upload successful!'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {file?.name} {t('upload.uploadSuccessDesc') || 'is now queued for AI review.'}
              </Typography>
            </Alert>
          )}

          {/* ─── Error State ─────────────────────────────────────────────── */}
          {isFailed && (
            <Alert
              icon={<ErrorIcon fontSize="inherit" />}
              severity="error"
              sx={{ borderRadius: 2 }}
              action={
                <Button
                  color="error"
                  size="small"
                  startIcon={<ReplayIcon />}
                  onClick={onRetry}
                  sx={{ fontWeight: 600, textTransform: 'none' }}
                >
                  {t('common.retry') || 'Retry'}
                </Button>
              }
            >
              <Typography variant="body2" fontWeight={600}>
                {t('common.failed') || 'Upload failed'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {isNetworkError ? t('common.apiUnavailable') : (apiError || t('upload.apiFailed'))}
              </Typography>
            </Alert>
          )}

          {/* ─── Action Buttons ──────────────────────────────────────────── */}
          {!isCompleted && (
            <UploadActions
              canUpload={canUpload}
              isUploading={isUploading}
              hasFile={!!file}
              onUpload={onUpload}
              onClear={onClear}
            />
          )}

          {isCompleted && (
            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                onClick={onClear}
                sx={{ borderRadius: '10px', textTransform: 'none' }}
              >
                {t('dashboard.uploadNewDiagram') || 'Upload Another'}
              </Button>
            </Box>
          )}

        </Stack>
      </CardContent>
    </Card>
  );
};

export default UploadCard;
