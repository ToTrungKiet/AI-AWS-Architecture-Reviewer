import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SectionCard from './SectionCard';
import { useLanguage } from '../../../contexts/LanguageContext';

const NotificationSettings = ({ settings, onChange }) => {
  const { t } = useLanguage();
  const switches = [
    { id: 'email', label: t('settings.emailNotif'), desc: t('settings.emailNotifDesc') },
    { id: 'reviewCompleted', label: t('settings.reviewCompleted'), desc: t('settings.reviewCompletedDesc') },
    { id: 'uploadFailed', label: t('settings.uploadFailed'), desc: t('settings.uploadFailedDesc') },
    { id: 'weeklySummary', label: t('settings.weeklySummary'), desc: t('settings.weeklySummaryDesc') },
    { id: 'system', label: t('settings.systemNotif'), desc: t('settings.systemNotifDesc') },
  ];

  return (
    <SectionCard
      title={t('settings.notifications')}
      description={t('settings.notificationsDesc')}
      icon={<NotificationsIcon />}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {switches.map((sw) => (
          <Box key={sw.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ pr: 3 }}>
              <Typography variant="body2" fontWeight={700}>{sw.label}</Typography>
              <Typography variant="caption" color="text.secondary">{sw.desc}</Typography>
            </Box>
            <FormControlLabel
              control={
                <Switch 
                  checked={settings[sw.id]} 
                  onChange={(e) => onChange(sw.id, e.target.checked)} 
                  color="primary"
                />
              }
              label=""
              sx={{ m: 0 }}
            />
          </Box>
        ))}
      </Box>
    </SectionCard>
  );
};

export default NotificationSettings;
