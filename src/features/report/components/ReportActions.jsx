import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import HistoryIcon from '@mui/icons-material/History';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import PrintIcon from '@mui/icons-material/Print';
import ShareIcon from '@mui/icons-material/Share';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * ReportActions
 * Bottom action bar. Download, Print, and Share are placeholders.
 */
const ReportActions = ({ onDownload, isDownloading, pdfUrl }) => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        mt: 2,
      }}
    >
      <Button
        variant="outlined"
        color="inherit"
        startIcon={<HistoryIcon />}
        onClick={() => navigate(ROUTES.HISTORY)}
        sx={{ borderRadius: '10px', borderColor: 'divider', width: { xs: '100%', sm: 'auto' } }}
      >
        {t('report.backToHistory')}
      </Button>

      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', width: { xs: '100%', sm: 'auto' } }}>
        <Button
          variant="outlined"
          startIcon={<ShareIcon />}
          disabled
          sx={{ borderRadius: '10px', width: { xs: '100%', sm: 'auto' } }}
        >
          {t('common.share')}
        </Button>
        <Button
          variant="outlined"
          startIcon={<PrintIcon />}
          onClick={() => window.print()}
          sx={{ borderRadius: '10px', width: { xs: '100%', sm: 'auto' } }}
        >
          {t('common.print')}
        </Button>
        <Button
          variant="contained"
          color="primary"
          startIcon={<PictureAsPdfIcon />}
          onClick={onDownload}
          disabled={isDownloading || !pdfUrl}
          sx={{ borderRadius: '10px', width: { xs: '100%', sm: 'auto' } }}
        >
          {isDownloading ? (t('common.downloading') || 'Downloading...') : (pdfUrl ? t('common.downloadPdf') : (t('common.pdfNotReady') || 'PDF chưa sẵn sàng để tải xuống'))}
        </Button>
      </Box>
    </Box>
  );
};

export default ReportActions;
