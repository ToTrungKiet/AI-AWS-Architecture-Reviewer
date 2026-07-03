import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import AssignmentIcon from '@mui/icons-material/Assignment';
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
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>{item}</Typography>
        </Box>
      ))}
    </Box>
  </Box>
);

/**
 * BestPractices
 * Displays implemented, missing, and AWS recommended practices.
 */
const BestPractices = ({ bestPractices }) => {
  const { t } = useLanguage();
  return (
  <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none', height: '100%' }}>
    <CardContent sx={{ p: { xs: 3, md: 4 } }}>
      <Typography variant="h6" fontWeight={700} gutterBottom>{t('report.bestPracticesAudit')}</Typography>
      <Divider sx={{ mb: 3 }} />

      <ListGroup
        title={t('report.implementedPractices')}
        icon={<CheckCircleIcon sx={{ color: 'success.main', fontSize: 20 }} />}
        items={bestPractices.implemented}
        iconColor="success.main"
      />
      <ListGroup
        title={t('report.missingPractices')}
        icon={<CancelIcon sx={{ color: 'error.main', fontSize: 20 }} />}
        items={bestPractices.missing}
        iconColor="error.main"
      />
      <ListGroup
        title={t('report.awsGuidance')}
        icon={<AssignmentIcon sx={{ color: 'info.main', fontSize: 20 }} />}
        items={bestPractices.awsRecommendations}
        iconColor="info.main"
      />
    </CardContent>
  </Card>
  );
};

export default BestPractices;
