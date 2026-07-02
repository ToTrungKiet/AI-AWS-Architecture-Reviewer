import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Chip from '@mui/material/Chip';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import ImageIcon from '@mui/icons-material/Image';
import DeleteIcon from '@mui/icons-material/Delete';
import RefreshIcon from '@mui/icons-material/Refresh';
import { UPLOAD_STATUS } from '../constants/uploadConfig';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * Returns a file-type-specific icon component.
 */
const getFileIcon = (type) => {
  if (type === 'application/pdf') return <PictureAsPdfIcon sx={{ fontSize: 40, color: 'error.main' }} />;
  if (type.startsWith('image/')) return <ImageIcon sx={{ fontSize: 40, color: 'info.main' }} />;
  return <InsertDriveFileIcon sx={{ fontSize: 40, color: 'text.secondary' }} />;
};

/**
 * Formats raw byte count to a human-readable string.
 */
const formatBytes = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const getStatusChipConfig = (t) => ({
  [UPLOAD_STATUS.READY]: { label: t('upload.readyToUpload') || 'Ready to Upload', color: 'primary' },
  [UPLOAD_STATUS.UPLOADING]: { label: t('upload.uploadingTitle') || 'Uploading…', color: 'info' },
  [UPLOAD_STATUS.COMPLETED]: { label: t('common.completed') || 'Uploaded', color: 'success' },
  [UPLOAD_STATUS.FAILED]: { label: t('common.failed') || 'Failed', color: 'error' },
});

/**
 * FilePreview
 * Displays selected file metadata and Remove / Replace controls.
 * Stateless — all actions delegated to parent via props.
 */
const FilePreview = ({ file, status, onRemove, onReplace }) => {
  const { t } = useLanguage();
  if (!file) return null;

  const chipConfig = getStatusChipConfig(t)[status];
  const isLocked = status === UPLOAD_STATUS.UPLOADING || status === UPLOAD_STATUS.COMPLETED;

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        p: 2,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        bgcolor: 'background.paper',
        flexWrap: { xs: 'wrap', sm: 'nowrap' },
      }}
      aria-label="Selected file details"
    >
      {/* File icon */}
      <Box sx={{ flexShrink: 0 }}>
        {getFileIcon(file.type)}
      </Box>

      {/* File metadata */}
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography
          variant="body1"
          fontWeight={600}
          noWrap
          title={file.name}
        >
          {file.name}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5, flexWrap: 'wrap' }}>
          <Typography variant="caption" color="text.secondary">
            {file.type || 'Unknown type'}
          </Typography>
          <Typography variant="caption" color="text.disabled">·</Typography>
          <Typography variant="caption" color="text.secondary">
            {formatBytes(file.size)}
          </Typography>
          {chipConfig && (
            <Chip
              label={chipConfig.label}
              color={chipConfig.color}
              size="small"
              sx={{ fontWeight: 600, borderRadius: 1, height: 20, fontSize: '0.7rem' }}
            />
          )}
        </Box>
      </Box>

      {/* Actions */}
      {!isLocked && (
        <Box sx={{ display: 'flex', gap: 0.5, flexShrink: 0 }}>
          <Tooltip title={t('common.refresh') || "Replace file"}>
            <IconButton
              size="small"
              onClick={onReplace}
              aria-label="Replace selected file"
              sx={{ color: 'text.secondary' }}
            >
              <RefreshIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title={t('upload.removeFile') || "Remove file"}>
            <IconButton
              size="small"
              onClick={onRemove}
              aria-label="Remove selected file"
              sx={{ color: 'error.main' }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      )}
    </Box>
  );
};

export default FilePreview;
