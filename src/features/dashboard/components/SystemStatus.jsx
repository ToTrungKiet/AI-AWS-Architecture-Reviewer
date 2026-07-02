import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { SYSTEM_STATUS } from '../constants/dashboardData';

import { useLanguage } from '../../../contexts/LanguageContext';

const statusConfig = (t) => ({
  operational: { label: t('status.operational') || 'Operational', color: 'success' },
  degraded: { label: t('status.degraded') || 'Degraded', color: 'warning' },
  down: { label: t('status.down') || 'Down', color: 'error' },
});

const SystemStatus = () => {
  const { t } = useLanguage();
  const allOperational = SYSTEM_STATUS.every((s) => s.status === 'operational');
  const configMap = statusConfig(t);

  return (
    <Card
      sx={{
        borderRadius: 4,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: 'none',
        height: '100%',
      }}
    >
      <CardHeader
        title={
          <Typography variant="h6" fontWeight={600} fontSize="1rem">
            {t('dashboard.systemStatus') || 'System Health'}
          </Typography>
        }
        subheader={
          <Chip
            label={allOperational ? (t('dashboard.allOperational') || 'All Systems Operational') : (t('dashboard.degraded') || 'Degraded Performance')}
            color={allOperational ? 'success' : 'warning'}
            size="small"
            sx={{ fontWeight: 600, borderRadius: 1, mt: 0.5 }}
          />
        }
        sx={{ pb: 1 }}
      />
      <CardContent sx={{ pt: 0 }}>
        <Grid container spacing={1.5}>
          {SYSTEM_STATUS.map((service) => {
            const config = configMap[service.status] || configMap.operational;
            return (
              <Grid size={{ xs: 12 }} key={service.name}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    py: 1.25,
                    px: 1.5,
                    borderRadius: 2,
                    bgcolor: 'action.hover',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <FiberManualRecordIcon
                      sx={{
                        fontSize: 10,
                        color: `${config.color}.main`,
                      }}
                    />
                    <Typography variant="body2" fontWeight={500}>
                      {service.name}
                    </Typography>
                  </Box>
                  <Chip
                    label={config.label}
                    color={config.color}
                    size="small"
                    variant="outlined"
                    sx={{ fontWeight: 600, borderRadius: 1, fontSize: '0.7rem', height: 22 }}
                  />
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </CardContent>
    </Card>
  );
};

export default SystemStatus;
