import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import { useLanguage } from '../../contexts/LanguageContext';

const Footer = () => {
  const theme = useTheme();
  const { t } = useLanguage();

  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: { xs: 2, lg: 3 },
        mt: 'auto',
        borderTop: `1px solid ${theme.palette.divider}`,
        bgcolor: 'background.paper',
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 2,
      }}
    >
      <Typography variant="body2" color="text.secondary">
        &copy; {new Date().getFullYear()} {t('common.footerText') || 'AI-Powered AWS Architecture Review Platform. All rights reserved.'}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {t('settings.version') || 'Version'} {import.meta.env.VITE_APP_VERSION || '1.0.0'}
      </Typography>
    </Box>
  );
};

export default Footer;
