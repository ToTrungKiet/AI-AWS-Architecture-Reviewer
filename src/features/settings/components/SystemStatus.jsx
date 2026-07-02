import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import StorageIcon from '@mui/icons-material/Storage';
import SectionCard from './SectionCard';
import { SYSTEM_STATUS } from '../constants/settingsData';
import { useLanguage } from '../../../contexts/LanguageContext';

const getStatusColor = (status) => {
  if (status === 'OPERATIONAL') return 'success';
  if (status === 'DEGRADED') return 'warning';
  return 'error';
};

const SystemStatus = () => {
  const { t } = useLanguage();
  return (
    <SectionCard
      title={t('settings.systemStatus')}
      description={t('settings.systemStatusDesc')}
      icon={<StorageIcon />}
    >
      <Grid container spacing={2}>
        {SYSTEM_STATUS.map((item) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.service}>
            <Box 
              sx={{ 
                p: 2, 
                borderRadius: 2, 
                border: '1px solid', 
                borderColor: 'divider',
                display: 'flex',
                flexDirection: 'column',
                gap: 1
              }}
            >
              <Typography variant="body2" fontWeight={700} noWrap>
                {t(`settings.service_${item.service.replace(/\s+/g, '')}`) || item.service}
              </Typography>
              <Box sx={{ alignSelf: 'flex-start' }}>
                {/* 
                  Reusing the existing StatusBadge but we pass in our mapped color via a wrapper 
                  or we can just use a standard Chip if StatusBadge doesn't support 'OPERATIONAL'.
                  Since StatusBadge assumes specific review statuses, a standard Chip is safer here.
                */}
                <Typography 
                  variant="caption" 
                  sx={{ 
                    fontWeight: 700, 
                    color: `${getStatusColor(item.status)}.main`,
                    bgcolor: `${getStatusColor(item.status)}.light`,
                    px: 1, 
                    py: 0.5, 
                    borderRadius: 1,
                    display: 'inline-block'
                  }}
                >
                  {t(`settings.status_${item.status}`) || item.status}
                </Typography>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    </SectionCard>
  );
};

export default SystemStatus;
