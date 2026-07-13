import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import CloudIcon from '@mui/icons-material/Cloud';
import { useLanguage } from '../../../contexts/LanguageContext';

const getServiceIcon = () => {
  return <CloudIcon sx={{ fontSize: 24, color: 'primary.main' }} />;
};

const formatConfidence = (value) => {
  const numberValue = Number(value);
  if (!Number.isFinite(numberValue)) return 'N/A';
  if (numberValue <= 1) return `${Math.round(numberValue * 100)}%`;
  return `${Math.round(numberValue)}%`;
};

/**
 * AwsServicesList
 * Renders a list of AWS services detected in the diagram.
 */
const AwsServicesList = ({ services }) => {
  const { t } = useLanguage();
  const safeServices = Array.isArray(services) ? services : [];

  return (
    <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none', height: '100%' }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" fontWeight={700}>{t('report.detectedAwsServices') || 'Dịch vụ AWS đã phát hiện'}</Typography>
          <Chip label={`${safeServices.length} ${t('common.totalServices') || 'dịch vụ'}`} size="small" sx={{ fontWeight: 600, bgcolor: 'action.hover' }} />
        </Box>
        <Divider sx={{ mb: 3 }} />

        {safeServices.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            {t('common.noDataAvailable') || 'No AWS services detected yet.'}
          </Typography>
        ) : (
          <Grid container spacing={2}>
            {safeServices.map((svc, idx) => {
              const confString = formatConfidence(svc?.confidence);
              const confValue = Number.isFinite(Number(svc?.confidence)) 
                ? (Number(svc.confidence) <= 1 ? Number(svc.confidence) : Number(svc.confidence) / 100)
                : 0;
              const color = confValue >= 0.8 ? 'success' : confValue >= 0.5 ? 'warning' : 'error';

              return (
                <Grid size={{ xs: 12, sm: 6, lg: 12 }} key={svc?.name || idx}>
                  <Box
                    sx={{
                      p: 1.5,
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      bgcolor: 'action.hover',
                      border: '1px solid',
                      borderColor: 'divider',
                      transition: 'background-color 0.2s',
                      '&:hover': {
                        bgcolor: 'action.selected'
                      }
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', p: 0.5, bgcolor: 'background.paper', borderRadius: 1.5 }}>
                        {getServiceIcon()}
                      </Box>
                      <Typography variant="body2" fontWeight={700} sx={{ wordBreak: 'break-word' }}>
                        {svc?.name || 'Unknown Service'}
                      </Typography>
                    </Box>
                    <Chip
                      label={confString}
                      size="small"
                      color={color}
                      variant="filled"
                      sx={{ height: 24, fontSize: '0.75rem', fontWeight: 700, borderRadius: 1.5, opacity: 0.9 }}
                    />
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        )}
      </CardContent>
    </Card>
  );
};

export default AwsServicesList;
