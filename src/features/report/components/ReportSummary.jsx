import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import StatusBadge from '../../../components/StatusBadge/StatusBadge';
import { useLanguage } from '../../../contexts/LanguageContext';
import { formatDateTime } from '../../../utils/formatters';

const RISK_COLORS = { LOW: 'success', MEDIUM: 'warning', HIGH: 'error' };

const MetaRow = ({ label, value }) => (
  <Grid container spacing={2} sx={{ py: 1.25, alignItems: 'center' }}>
    <Grid size={{ xs: 12, sm: 5 }}>
      <Typography variant="body2" color="text.secondary" fontWeight={500}>{label}:</Typography>
    </Grid>
    <Grid size={{ xs: 12, sm: 7 }} sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
      <Box sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: { xs: 'flex-start', sm: 'flex-end' }, width: '100%' }}>
        {typeof value === 'string' ? (
          <Typography variant="body2" fontWeight={600} sx={{ wordBreak: 'break-word' }}>{value}</Typography>
        ) : value}
      </Box>
    </Grid>
  </Grid>
);


/**
 * ReportSummary
 * Top card showing report metadata in two columns.
 */
const ReportSummary = ({ meta }) => {
  const { t, currentLanguage } = useLanguage();
  const leftRows = [
    { label: t('history.colId'), value: meta.reviewId },
    { label: t('report.architecture'), value: meta.architectureName },
    { label: t('report.fileName'), value: meta.fileName },
    { label: t('report.reportVersion'), value: meta.reportVersion },
  ];
  const rightRows = [
    { label: t('report.reviewDate'), value: formatDateTime(meta.reviewDate, currentLanguage) },
    { label: t('report.generatedDate'), value: formatDateTime(meta.generatedDate, currentLanguage) },
    { label: t('history.colStatus'), value: <StatusBadge status={meta.overallStatus} /> },
    { label: t('report.riskLevel'), value: <Chip label={t(`risk.${meta.riskLevel.toLowerCase()}`)} color={RISK_COLORS[meta.riskLevel] || 'default'} size="small" sx={{ fontWeight: 700 }} /> },
  ];

  return (
    <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>{t('report.summaryTitle')}</Typography>
        <Divider sx={{ mb: 2 }} />
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            {leftRows.map((r) => (
              <Box key={r.label}>
                <MetaRow label={r.label} value={r.value} />
                <Divider />
              </Box>
            ))}
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            {rightRows.map((r, i) => (
              <Box key={r.label}>
                <MetaRow label={r.label} value={r.value} />
                {i < rightRows.length - 1 && <Divider />}
              </Box>
            ))}
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default ReportSummary;
