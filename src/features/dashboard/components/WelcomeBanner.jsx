import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import HistoryIcon from '@mui/icons-material/History';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import { useLanguage } from '../../../contexts/LanguageContext';

const WelcomeBanner = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <Card
      sx={{
        p: { xs: 3, md: 4 },
        borderRadius: 4,
        background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
        color: '#FFFFFF',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 600 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          {t('dashboard.welcomeTitle')}
        </Typography>
        <Typography variant="body1" sx={{ mb: 4, color: 'rgba(255,255,255,0.8)' }}>
          {t('dashboard.welcomeSubtitle') || 'Automate your AWS infrastructure reviews. Upload your architecture diagrams to instantly extract services, analyze against Well-Architected frameworks, and generate comprehensive reports.'}
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            color="primary"
            startIcon={<CloudUploadIcon />}
            onClick={() => navigate(ROUTES.UPLOAD)}
            sx={{ px: 3, py: 1.5, borderRadius: '12px' }}
          >
            {t('navigation.uploadDiagram')}
          </Button>
          <Button
            variant="outlined"
            startIcon={<HistoryIcon />}
            onClick={() => navigate(ROUTES.HISTORY)}
            sx={{ 
              px: 3, py: 1.5, borderRadius: '12px', 
              borderColor: 'rgba(255,255,255,0.3)', 
              color: '#FFFFFF',
              '&:hover': { borderColor: '#FFFFFF', bgcolor: 'rgba(255,255,255,0.05)' }
            }}
          >
            {t('navigation.reviewHistory')}
          </Button>
        </Box>
      </Box>

      {/* Decorative Background Element */}
      <Box
        sx={{
          position: 'absolute',
          top: -100,
          right: -50,
          width: 300,
          height: 300,
          background: 'radial-gradient(circle, rgba(255,153,0,0.15) 0%, rgba(255,153,0,0) 70%)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
    </Card>
  );
};

export default WelcomeBanner;
