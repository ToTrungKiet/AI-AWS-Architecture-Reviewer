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
  // Placeholder icon mapping. In a real app, use official AWS SVG icons.
  return <CloudIcon sx={{ fontSize: 32, color: 'primary.main' }} />;
};

/**
 * AwsServicesList
 * Renders a grid of AWS services detected in the diagram.
 */
const AwsServicesList = ({ services }) => {
  const { t } = useLanguage();
  return (
    <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" fontWeight={700}>{t('report.detectedAwsServices')}</Typography>
          <Chip label={`${services.length} ${t('common.totalServices')}`} size="small" sx={{ fontWeight: 600 }} />
        </Box>
        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={2}>
          {services.map((svc) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={svc.id}>
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  border: '1px solid',
                  borderColor: 'divider',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 2,
                  height: '100%',
                }}
              >
                <Box sx={{ mt: 0.5 }}>{getServiceIcon(svc.id)}</Box>
                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                    <Typography variant="body2" fontWeight={700}>{svc.name}</Typography>
                    <Chip label={t('report.detected')} size="small" color="success" variant="outlined" sx={{ height: 18, fontSize: '0.65rem' }} />
                  </Box>
                  <Typography variant="caption" color="text.secondary" display="block" sx={{ lineHeight: 1.5 }}>
                    {svc.role}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
};

export default AwsServicesList;
