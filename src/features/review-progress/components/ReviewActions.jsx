import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import RefreshIcon from '@mui/icons-material/Refresh';
import CancelIcon from '@mui/icons-material/Cancel';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AssessmentIcon from '@mui/icons-material/Assessment';
import DownloadIcon from '@mui/icons-material/Download';
import { useNavigate } from 'react-router-dom';
import { ROUTES, buildReportRoute } from '../../../constants/routes';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * ReviewActions
 * Action buttons bar. No real API calls — all handlers are no-ops or navigate.
 */
const ReviewActions = ({ reviewId, isCompleted, isFailed, isProcessing, onRefresh, onCancel }) => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        flexWrap: 'wrap',
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: { xs: 'stretch', sm: 'flex-end' },
      }}
    >
      {/* Back to Dashboard — always visible */}
      <Button
        variant="outlined"
        color="inherit"
        startIcon={<DashboardIcon />}
        onClick={() => navigate(ROUTES.DASHBOARD)}
        sx={{
          borderRadius: '10px',
          borderColor: 'divider',
          color: 'text.secondary',
          width: { xs: '100%', sm: 'auto' },
        }}
      >
        {t('common.dashboard')}
      </Button>

      {/* Cancel — only while processing */}
      {isProcessing && (
        <Button
          variant="outlined"
          color="error"
          startIcon={<CancelIcon />}
          onClick={onCancel}
          sx={{ borderRadius: '10px', width: { xs: '100%', sm: 'auto' } }}
        >
          {t('progress.cancelBtn')}
        </Button>
      )}

      {/* Refresh — while processing or failed */}
      {!isCompleted && (
        <Button
          variant="outlined"
          color="primary"
          startIcon={<RefreshIcon />}
          onClick={onRefresh}
          sx={{ borderRadius: '10px', width: { xs: '100%', sm: 'auto' } }}
        >
          {t('common.refresh')}
        </Button>
      )}

      {/* Download Report placeholder — only on completion */}
      {isCompleted && (
        <Button
          variant="outlined"
          color="success"
          startIcon={<DownloadIcon />}
          disabled
          sx={{ borderRadius: '10px', width: { xs: '100%', sm: 'auto' } }}
        >
          {t('common.downloadPdf') || 'Download PDF'}
        </Button>
      )}

      {/* View Report — enabled on completion */}
      <Button
        variant="contained"
        color={isFailed ? 'error' : 'primary'}
        startIcon={<AssessmentIcon />}
        disabled={!isCompleted}
        onClick={() => navigate(buildReportRoute(reviewId))}
        sx={{ borderRadius: '10px', px: 3, width: { xs: '100%', sm: 'auto' } }}
      >
        {t('common.viewReport') || 'View Report'}
      </Button>
    </Box>
  );
};

export default ReviewActions;
