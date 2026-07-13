import { useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * ArchitectureOverview
 * Displays diagram image (or placeholder) and technical metadata.
 */
const ArchitectureOverview = ({ meta }) => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  const formatFileSize = (bytes) => {
    if (!bytes) return 'Unknown';
    const mb = bytes / (1024 * 1024);
    if (mb < 1) {
      const kb = bytes / 1024;
      return `${kb.toFixed(2)} KB`;
    }
    return `${mb.toFixed(2)} MB`;
  };

  const details = [
    { label: t('report.architecture') || 'Kiến trúc', value: meta.architectureName || 'Unknown' },
    { label: t('report.fileName') || 'Tên tệp', value: meta.fileName || 'Unknown' },
    { label: 'File Type', value: meta.fileType || 'Unknown' },
    { label: 'File Size', value: formatFileSize(meta.fileSize) },
    { label: 'Trạng thái phân tích', value: meta.status || 'Unknown' },
  ];

  const handleOpen = () => {
    if (meta.diagramImageUrl) {
      setOpen(true);
    }
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none', height: '100%' }}>
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Typography variant="h6" fontWeight={700} gutterBottom>{t('report.architectureOverview') || 'Tổng quan kiến trúc'}</Typography>
          <Divider sx={{ mb: 3 }} />

          <Grid container spacing={3}>
            {/* Diagram or placeholder */}
            <Grid size={{ xs: 12, md: 5 }}>
              <Box
                onClick={handleOpen}
                sx={{
                  borderRadius: 3,
                  border: meta.diagramImageUrl ? '1px dashed' : '2px dashed',
                  borderColor: 'divider',
                  bgcolor: meta.diagramImageUrl ? 'rgba(255,255,255,0.4)' : 'action.hover',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: 260,
                  gap: 1.5,
                  p: meta.diagramImageUrl ? 1 : 3,
                  cursor: meta.diagramImageUrl ? 'pointer' : 'default',
                  overflow: 'hidden',
                  position: 'relative'
                }}
                aria-label="Architecture diagram"
              >
                {meta.diagramImageUrl ? (
                  <Box
                    component="img"
                    src={meta.diagramImageUrl}
                    alt={meta.fileName || 'Architecture diagram'}
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      display: 'block'
                    }}
                  />
                ) : (
                  <>
                    <AccountTreeIcon sx={{ fontSize: 56, color: 'text.disabled' }} />
                    <Typography variant="body2" color="text.disabled" align="center" sx={{ wordBreak: 'break-all' }}>
                      Sơ đồ chưa có URL xem trước.
                    </Typography>
                  </>
                )}
                {meta.diagramImageUrl && (
                  <Chip 
                    label={t('report.diagramAnalyzed') || 'Diagram Analyzed'} 
                    size="small" 
                    color="success" 
                    sx={{ fontWeight: 600, position: 'absolute', bottom: 8, right: 8, opacity: 0.9 }} 
                  />
                )}
              </Box>
            </Grid>

            {/* Metadata */}
            <Grid size={{ xs: 12, md: 7 }}>
              <Grid container spacing={2}>
                {details.map((item) => (
                  <Grid size={{ xs: 6 }} key={item.label}>
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: 'action.hover',
                        border: '1px solid',
                        borderColor: 'divider',
                        height: '100%',
                      }}
                    >
                      <Typography variant="caption" color="text.secondary" fontWeight={600} display="block" sx={{ mb: 0.5 }}>
                        {item.label}
                      </Typography>
                      <Typography variant="body2" fontWeight={700} sx={{ wordBreak: 'break-all' }}>
                        {item.value}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Image Modal */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: 'background.paper',
            backgroundImage: 'none',
            borderRadius: 3,
            overflow: 'hidden'
          }
        }}
      >
        <Box sx={{ position: 'relative', p: 1 }}>
          <IconButton
            onClick={handleClose}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              bgcolor: 'background.paper',
              '&:hover': { bgcolor: 'action.hover' },
              zIndex: 1,
            }}
          >
            <CloseIcon />
          </IconButton>
          <Box
            component="img"
            src={meta.diagramImageUrl}
            alt="Architecture Diagram Full Size"
            sx={{
              width: '100%',
              height: 'auto',
              maxHeight: '85vh',
              objectFit: 'contain',
              display: 'block',
              borderRadius: 2
            }}
          />
        </Box>
      </Dialog>
    </>
  );
};

export default ArchitectureOverview;
