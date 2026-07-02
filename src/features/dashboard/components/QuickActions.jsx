import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import HistoryIcon from '@mui/icons-material/History';
import SettingsIcon from '@mui/icons-material/Settings';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import { useLanguage } from '../../../contexts/LanguageContext';

const QuickActions = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const actions = [
    {
      title: t('navigation.uploadDiagram'),
      description: t('upload.pageSubtitle') || 'Start a new architecture review',
      icon: <CloudUploadIcon sx={{ fontSize: 28 }} />,
      color: 'primary.main',
      path: ROUTES.UPLOAD,
    },
    {
      title: t('navigation.reviewHistory'),
      description: t('history.pageSubtitle') || 'View past architecture reviews',
      icon: <HistoryIcon sx={{ fontSize: 28 }} />,
      color: 'info.main',
      path: ROUTES.HISTORY,
    },
    {
      title: t('navigation.settings'),
      description: t('settings.pageSubtitle') || 'Manage preferences and rules',
      icon: <SettingsIcon sx={{ fontSize: 28 }} />,
      color: 'secondary.main',
      path: ROUTES.SETTINGS,
    },
  ];

  return (
    <Grid container spacing={3}>
      {actions.map((action, index) => (
        <Grid size={{ xs: 12, md: 4 }} key={index}>
          <Card
            onClick={() => navigate(action.path)}
            sx={{
              borderRadius: 4,
              cursor: 'pointer',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              border: '1px solid',
              borderColor: 'divider',
              boxShadow: 'none',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 24px -10px rgba(0,0,0,0.1)',
                '& .action-arrow': {
                  transform: 'translateX(4px)',
                }
              },
            }}
          >
            <CardContent sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 56,
                  height: 56,
                  borderRadius: '16px',
                  bgcolor: 'action.hover',
                  color: action.color,
                }}
              >
                {action.icon}
              </Box>
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="h6" fontWeight={600} fontSize="1rem" gutterBottom>
                  {action.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {action.description}
                </Typography>
              </Box>
              <IconButton 
                size="small" 
                className="action-arrow"
                sx={{ transition: 'transform 0.2s ease', color: 'text.disabled' }}
              >
                <ArrowForwardIcon />
              </IconButton>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default QuickActions;
