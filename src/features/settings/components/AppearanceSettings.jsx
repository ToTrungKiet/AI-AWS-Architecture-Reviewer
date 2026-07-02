import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import PaletteIcon from '@mui/icons-material/Palette';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import SettingsIcon from '@mui/icons-material/Settings';
import SectionCard from './SectionCard';
import { useLanguage } from '../../../contexts/LanguageContext';

const AppearanceSettings = ({ settings, onChange }) => {
  const { t } = useLanguage();
  return (
    <SectionCard
      title={t('settings.appearance')}
      description={t('settings.appearanceDesc')}
      icon={<PaletteIcon />}
    >
      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" fontWeight={600} gutterBottom>
          {t('settings.themeMode')}
        </Typography>
        <FormControl>
          <RadioGroup
            row
            value={settings.themeMode}
            onChange={(e) => onChange('themeMode', e.target.value)}
          >
            <FormControlLabel 
              value="light" 
              control={<Radio />} 
              label={<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><LightModeIcon fontSize="small"/> {t('settings.light')}</Box>} 
            />
            <FormControlLabel 
              value="dark" 
              control={<Radio />} 
              label={<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><DarkModeIcon fontSize="small"/> {t('settings.dark')}</Box>} 
            />
            <FormControlLabel 
              value="system" 
              control={<Radio />} 
              label={<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><SettingsIcon fontSize="small"/> {t('settings.system')}</Box>} 
            />
          </RadioGroup>
        </FormControl>
      </Box>

      {/* Theme Preview Card Placeholder */}
      <Box 
        sx={{ 
          p: 3, 
          borderRadius: 2, 
          border: '1px solid', 
          borderColor: 'divider',
          bgcolor: settings.themeMode === 'dark' ? 'grey.900' : 'grey.100',
          color: settings.themeMode === 'dark' ? 'grey.300' : 'text.primary',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 120
        }}
      >
        <Typography variant="body2" fontWeight={600}>{t('settings.themePreview')}</Typography>
        <Typography variant="caption" sx={{ mt: 1 }}>
          {t('settings.themePreviewText1')}<Typography component="span" fontWeight={700} color="primary.main">{t(`settings.${settings.themeMode}`)}</Typography>{t('settings.themePreviewText2')}
        </Typography>
      </Box>
    </SectionCard>
  );
};

export default AppearanceSettings;
