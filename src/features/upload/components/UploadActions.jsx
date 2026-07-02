import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * UploadActions
 * Stateless action bar with Upload and Clear buttons.
 * Upload is disabled when canUpload is false.
 * Loading spinner appears during upload.
 */
const UploadActions = ({ canUpload, isUploading, onUpload, onClear, hasFile }) => {
  const { t } = useLanguage();
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'flex-end',
      }}
    >
      {hasFile && (
        <Button
          variant="outlined"
          color="inherit"
          startIcon={<DeleteIcon />}
          onClick={onClear}
          disabled={isUploading}
          fullWidth={{ xs: true, sm: false }}
          sx={{
            borderRadius: '10px',
            width: { xs: '100%', sm: 'auto' },
            borderColor: 'divider',
            color: 'text.secondary',
          }}
          aria-label="Clear selected file"
        >
          {t('upload.removeFile') || 'Remove file'}
        </Button>
      )}

      <Button
        variant="contained"
        color="primary"
        startIcon={<CloudUploadIcon />}
        onClick={onUpload}
        disabled={!canUpload}
        loading={isUploading}
        sx={{
          borderRadius: '10px',
          px: 4,
          width: { xs: '100%', sm: 'auto' },
        }}
        aria-label="Start upload"
      >
        {isUploading ? t('common.processing') : t('common.upload')}
      </Button>
    </Box>
  );
};

export default UploadActions;
