import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import RefreshIcon from '@mui/icons-material/Refresh';
import RestoreIcon from '@mui/icons-material/Restore';
import WarningIcon from '@mui/icons-material/Warning';
import SectionCard from './SectionCard';
import { useLanguage } from '../../../contexts/LanguageContext';

const DangerZone = ({ onRequestAction }) => {
  const { t } = useLanguage();
  return (
    <SectionCard
      title={<Typography variant="h6" fontWeight={700} color="error.main">{t('settings.dangerZone')}</Typography>}
      description={t('settings.dangerZoneDesc')}
      icon={<WarningIcon sx={{ color: 'error.main' }} />}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2, border: '1px solid', borderColor: 'error.main', borderRadius: 2 }}>
          <Box>
            <Typography variant="body2" fontWeight={700}>{t('settings.resetPrefs')}</Typography>
            <Typography variant="caption" color="text.secondary">{t('settings.resetPrefsDesc')}</Typography>
          </Box>
          <Button 
            variant="outlined" 
            color="error" 
            size="small" 
            startIcon={<RestoreIcon />}
            onClick={() => onRequestAction('RESET_PREFERENCES')}
          >
            {t('settings.reset')}
          </Button>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2, border: '1px solid', borderColor: 'error.main', borderRadius: 2 }}>
          <Box>
            <Typography variant="body2" fontWeight={700}>{t('settings.clearCache')}</Typography>
            <Typography variant="caption" color="text.secondary">{t('settings.clearCacheDesc')}</Typography>
          </Box>
          <Button 
            variant="outlined" 
            color="error" 
            size="small" 
            startIcon={<DeleteIcon />}
            onClick={() => onRequestAction('CLEAR_CACHE')}
          >
            {t('settings.clearCache')}
          </Button>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2, border: '1px solid', borderColor: 'error.main', borderRadius: 2 }}>
          <Box>
            <Typography variant="body2" fontWeight={700}>{t('settings.restoreDefaults')}</Typography>
            <Typography variant="caption" color="text.secondary">{t('settings.restoreDefaultsDesc')}</Typography>
          </Box>
          <Button 
            variant="contained" 
            color="error" 
            size="small" 
            startIcon={<RefreshIcon />}
            onClick={() => onRequestAction('RESTORE_DEFAULTS')}
          >
            {t('settings.factoryReset')}
          </Button>
        </Box>
      </Box>
    </SectionCard>
  );
};

export default DangerZone;
