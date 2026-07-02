import { useState, useCallback } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { ACCEPTED_EXTENSIONS } from '../constants/uploadConfig';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * UploadDropZone
 * Drag-and-drop area. Stateless — calls onFileSelect(file) on change.
 * Hidden <input> is triggered on browse-button click or keyboard Enter.
 */
const UploadDropZone = ({ onFileSelect, disabled = false }) => {
  const { t } = useLanguage();
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) setIsDragOver(true);
  }, [disabled]);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    if (disabled) return;
    const dropped = e.dataTransfer.files[0];
    if (dropped) onFileSelect(dropped);
  }, [disabled, onFileSelect]);

  const handleBrowse = useCallback(() => {
    document.getElementById('upload-file-input').click();
  }, []);

  const handleInputChange = useCallback((e) => {
    const selected = e.target.files[0];
    if (selected) {
      onFileSelect(selected);
      // Reset input so the same file can be re-selected after clearing
      e.target.value = '';
    }
  }, [onFileSelect]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleBrowse();
    }
  }, [handleBrowse]);

  return (
    <Box
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label="Upload zone — drag and drop a file here or press Enter to browse"
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onKeyDown={handleKeyDown}
      onClick={handleBrowse}
      sx={{
        border: '2px dashed',
        borderColor: isDragOver ? 'primary.main' : 'divider',
        borderRadius: 3,
        p: { xs: 4, md: 6 },
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        cursor: disabled ? 'not-allowed' : 'pointer',
        textAlign: 'center',
        transition: 'all 0.2s ease',
        bgcolor: isDragOver ? 'primary.main' : 'background.default',
        opacity: isDragOver ? 0.08 : 1,
        '&:hover': !disabled ? {
          borderColor: 'primary.main',
          bgcolor: 'action.hover',
        } : {},
        '&:focus-visible': {
          outline: '3px solid',
          outlineColor: 'primary.main',
          outlineOffset: 2,
        },
        position: 'relative',
      }}
    >
      {/* Drag-over overlay — shown on top without affecting layout */}
      {isDragOver && (
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            bgcolor: 'primary.main',
            opacity: 0.08,
            borderRadius: 'inherit',
            pointerEvents: 'none',
          }}
        />
      )}

      <CloudUploadIcon
        sx={{
          fontSize: 64,
          color: isDragOver ? 'primary.main' : 'text.disabled',
          transition: 'color 0.2s',
        }}
      />

      <Box>
        <Typography variant="h6" fontWeight={600} color={isDragOver ? 'primary.main' : 'text.primary'}>
          {isDragOver ? t('upload.dragDropText') : t('upload.dragDropText')}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {t('upload.orText')}
        </Typography>
      </Box>

      <Button
        variant="contained"
        color="primary"
        size="medium"
        onClick={(e) => { e.stopPropagation(); handleBrowse(); }}
        disabled={disabled}
        sx={{ borderRadius: '10px', px: 3, pointerEvents: 'auto' }}
        aria-label="Browse files"
      >
        {t('upload.browseFiles')}
      </Button>

      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
        {ACCEPTED_EXTENSIONS.map((ext) => (
          <Typography
            key={ext}
            variant="caption"
            sx={{
              bgcolor: 'action.selected',
              px: 1,
              py: 0.25,
              borderRadius: 1,
              fontWeight: 600,
              textTransform: 'uppercase',
            }}
          >
            {ext.replace('.', '')}
          </Typography>
        ))}
      </Box>

      <Typography variant="caption" color="text.disabled">
        {t('upload.supportedFormats')}
      </Typography>

      {/* Hidden file input */}
      <input
        id="upload-file-input"
        type="file"
        accept={ACCEPTED_EXTENSIONS.join(',')}
        style={{ display: 'none' }}
        onChange={handleInputChange}
        aria-hidden="true"
        tabIndex={-1}
      />
    </Box>
  );
};

export default UploadDropZone;
