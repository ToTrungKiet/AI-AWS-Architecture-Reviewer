import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useLanguage } from '../../../contexts/LanguageContext';

const ListGroup = ({ title, icon, items, iconColor }) => (
  <Box sx={{ mb: 3, '&:last-child': { mb: 0 } }}>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
      {icon}
      <Typography variant="body2" fontWeight={700}>{title}</Typography>
    </Box>
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      {items.map((item, i) => (
        <Box key={i} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
          <Box sx={{ mt: 0.75, width: 4, height: 4, borderRadius: '50%', bgcolor: iconColor, flexShrink: 0 }} />
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
            {typeof item === 'string' ? item : JSON.stringify(item)}
          </Typography>
        </Box>
      ))}
    </Box>
  </Box>
);

/**
 * BestPractices
 * Displays string array of best practices.
 */
const BestPractices = ({ bestPractices }) => {
  const { t } = useLanguage();
  
  const safeBP = Array.isArray(bestPractices) ? bestPractices : [];

  if (safeBP.length === 0) {
    return (
      <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none', height: '100%' }}>
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Typography variant="h6" fontWeight={700} gutterBottom>{t('report.bestPracticesAudit') || 'Best Practices'}</Typography>
          <Divider sx={{ mb: 3 }} />
          <Typography variant="body2" color="text.secondary">
            {t('common.noDataAvailable') || 'No best practices data available.'}
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none', height: '100%' }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>{t('report.bestPracticesAudit') || 'Best Practices'}</Typography>
        <Divider sx={{ mb: 3 }} />

        <ListGroup
          title="Best Practices"
          icon={<CheckCircleIcon sx={{ color: 'success.main', fontSize: 20 }} />}
          items={safeBP}
          iconColor="success.main"
        />
      </CardContent>
    </Card>
  );
};

export default BestPractices;
