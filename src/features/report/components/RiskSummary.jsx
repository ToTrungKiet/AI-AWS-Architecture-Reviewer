import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import WarningIcon from '@mui/icons-material/Warning';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * RiskSummary
 * Simple list of risks.
 */
const RiskSummary = ({ risks }) => {
  const { t } = useLanguage();
  const safeRisks = Array.isArray(risks) ? risks : [];

  return (
    <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none', height: '100%' }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
          <WarningIcon sx={{ color: 'warning.main' }} />
          <Typography variant="h6" fontWeight={700}>{t('report.riskSummary') || 'Rủi ro chính'}</Typography>
        </Box>
        <Divider sx={{ mb: 3 }} />

        {safeRisks.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            Không phát hiện rủi ro rõ ràng.
          </Typography>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {safeRisks.map((item, i) => (
              <Typography key={i} variant="body2" color="text.secondary" sx={{ position: 'relative', pl: 2.5,
                '&::before': { content: '""', position: 'absolute', left: 8, top: 8, width: 4, height: 4, borderRadius: '50%', bgcolor: 'warning.main' }
              }}>
                {typeof item === 'string' ? item : JSON.stringify(item)}
              </Typography>
            ))}
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default RiskSummary;
