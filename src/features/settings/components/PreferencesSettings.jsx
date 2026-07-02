import Grid from '@mui/material/Grid';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import SettingsIcon from '@mui/icons-material/Settings';
import SectionCard from './SectionCard';
import { LANDING_PAGE_OPTIONS } from '../constants/settingsData';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * Language-aware option definitions built at render time so they respond to
 * language switches without requiring a hard-coded data file per locale.
 */
const getDateFormatOptions = (t) => [
  { value: 'MM/DD/YYYY', label: t('settings.dateFormatMMDDYYYY') || 'MM/DD/YYYY (12/31/2026)' },
  { value: 'DD/MM/YYYY', label: t('settings.dateFormatDDMMYYYY') || 'DD/MM/YYYY (31/12/2026)' },
  { value: 'YYYY-MM-DD', label: t('settings.dateFormatISO')      || 'YYYY-MM-DD (2026-12-31)' },
];

const getTimeFormatOptions = (t) => [
  { value: '12h', label: t('settings.timeFormat12h') || '12-hour (02:30 PM)' },
  { value: '24h', label: t('settings.timeFormat24h') || '24-hour (14:30)' },
];

const getTimezoneOptions = (t) => [
  { value: 'UTC',                label: t('settings.timezoneUTC')     || 'UTC (Coordinated Universal Time)' },
  { value: 'America/New_York',   label: t('settings.timezoneEastern') || 'Eastern Time (US & Canada)' },
  { value: 'America/Los_Angeles',label: t('settings.timezonePacific') || 'Pacific Time (US & Canada)' },
  { value: 'Europe/London',      label: t('settings.timezoneLondon')  || 'London' },
  { value: 'Asia/Tokyo',         label: t('settings.timezoneTokyo')   || 'Tokyo' },
];

const PreferencesSettings = ({ settings, onChange }) => {
  const { currentLanguage, changeLanguage, t } = useLanguage();

  const dateFormatOptions = getDateFormatOptions(t);
  const timeFormatOptions = getTimeFormatOptions(t);
  const timezoneOptions   = getTimezoneOptions(t);

  return (
    <SectionCard
      title={t('settings.preferences')}
      description={t('settings.preferencesDesc')}
      icon={<SettingsIcon />}
    >
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <FormControl fullWidth size="small">
            <InputLabel id="landing-page-label">{t('settings.defaultLandingPage') || 'Default Landing Page'}</InputLabel>
            <Select
              labelId="landing-page-label"
              label={t('settings.defaultLandingPage') || 'Default Landing Page'}
              value={settings.landingPage}
              onChange={(e) => onChange('landingPage', e.target.value)}
            >
              {LANDING_PAGE_OPTIONS.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>{t(`navigation.${opt.value.replace('/', '')}`) || opt.label}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        
        <Grid size={{ xs: 12, sm: 6 }}>
          <FormControl fullWidth size="small">
            <InputLabel id="items-per-page-label">{t('settings.itemsPerPage') || 'Items Per Page'}</InputLabel>
            <Select
              labelId="items-per-page-label"
              label={t('settings.itemsPerPage') || 'Items Per Page'}
              value={settings.itemsPerPage}
              onChange={(e) => onChange('itemsPerPage', e.target.value)}
            >
              <MenuItem value={10}>10</MenuItem>
              <MenuItem value={25}>25</MenuItem>
              <MenuItem value={50}>50</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <FormControl fullWidth size="small">
            <InputLabel id="date-format-label">{t('settings.dateFormat') || 'Date Format'}</InputLabel>
            <Select
              labelId="date-format-label"
              label={t('settings.dateFormat') || 'Date Format'}
              value={settings.dateFormat}
              onChange={(e) => onChange('dateFormat', e.target.value)}
            >
              {dateFormatOptions.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <FormControl fullWidth size="small">
            <InputLabel id="time-format-label">{t('settings.timeFormat') || 'Time Format'}</InputLabel>
            <Select
              labelId="time-format-label"
              label={t('settings.timeFormat') || 'Time Format'}
              value={settings.timeFormat}
              onChange={(e) => onChange('timeFormat', e.target.value)}
            >
              {timeFormatOptions.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <FormControl fullWidth size="small">
            <InputLabel id="language-label">{t('settings.language')}</InputLabel>
            <Select
              labelId="language-label"
              label={t('settings.language')}
              value={currentLanguage}
              onChange={(e) => changeLanguage(e.target.value)}
            >
              <MenuItem value="en">English (US)</MenuItem>
              <MenuItem value="vi">Tiếng Việt</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <FormControl fullWidth size="small">
            <InputLabel id="timezone-label">{t('settings.timezone') || 'Timezone'}</InputLabel>
            <Select
              labelId="timezone-label"
              label={t('settings.timezone') || 'Timezone'}
              value={settings.timezone}
              onChange={(e) => onChange('timezone', e.target.value)}
            >
              {timezoneOptions.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
      </Grid>
    </SectionCard>
  );
};

export default PreferencesSettings;
