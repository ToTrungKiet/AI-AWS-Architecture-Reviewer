import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import { useLanguage } from '../../../contexts/LanguageContext';
import { formatDuration } from '../../../utils/formatters';

/**
 * ArchitectureOverview
 * Displays diagram placeholder, description, and technical metadata.
 */
const ArchitectureOverview = ({ meta }) => {
  const { t, currentLanguage } = useLanguage();

  return (
    <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>{t('report.architectureOverview')}</Typography>
        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3}>
          {/* Diagram placeholder */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              sx={{
                borderRadius: 3,
                border: '2px dashed',
                borderColor: 'divider',
                bgcolor: 'action.hover',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: 200,
                gap: 1.5,
                p: 3,
              }}
              aria-label="Architecture diagram placeholder"
            >
              <AccountTreeIcon sx={{ fontSize: 56, color: 'text.disabled' }} />
              <Typography variant="body2" color="text.disabled" align="center">
                {meta.fileName}
              </Typography>
              <Chip label={t('report.diagramAnalyzed') || 'Diagram Analyzed'} size="small" color="success" sx={{ fontWeight: 600 }} />
            </Box>
          </Grid>

          {/* Metadata */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7, mb: 3 }}>
              {meta.architectureDescription}
            </Typography>

            <Grid container spacing={2}>
              {[
                { label: t('report.detectedAwsServices'), value: meta.detectedServicesCount },
                { label: t('report.complexity'), value: meta.estimatedComplexity },
                { label: t('report.reviewDuration'), value: formatDuration(meta.reviewDurationSeconds, currentLanguage) },
                { label: t('report.fileName'), value: meta.fileName },
              ].map((item) => (
                <Grid size={{ xs: 6 }} key={item.label}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      bgcolor: 'action.hover',
                      border: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    <Typography variant="caption" color="text.secondary" fontWeight={600} display="block">
                      {item.label}
                    </Typography>
                    <Typography variant="body1" fontWeight={700}>
                      {item.value}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default ArchitectureOverview;
