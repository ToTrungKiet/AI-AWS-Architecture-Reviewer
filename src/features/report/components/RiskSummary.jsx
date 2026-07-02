import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import WarningIcon from '@mui/icons-material/Warning';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * RiskSummary
 * Grouped lists of High, Medium, and Low risks.
 */
const RiskSummary = ({ risks }) => {
  const { t } = useLanguage();
  const groups = [
    { label: t('report.highRisks'), color: 'error', items: risks.high },
    { label: t('report.mediumRisks'), color: 'warning', items: risks.medium },
    { label: t('report.lowRisks'), color: 'success', items: risks.low },
  ];

  return (
    <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none', height: '100%' }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
          <WarningIcon sx={{ color: 'warning.main' }} />
          <Typography variant="h6" fontWeight={700}>{t('report.riskSummary')}</Typography>
        </Box>
        <Divider sx={{ mb: 3 }} />

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {groups.map((g) => (
            <Box key={g.label}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                <Chip label={g.items.length} size="small" color={g.color} sx={{ minWidth: 28, fontWeight: 700, borderRadius: 1 }} />
                <Typography variant="body2" fontWeight={700} color={`${g.color}.main`}>{g.label}</Typography>
              </Box>
              {g.items.length === 0 ? (
                <Typography variant="body2" color="text.disabled" sx={{ pl: 5 }}>{t('report.noRisks')}</Typography>
              ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, pl: 5 }}>
                  {g.items.map((item, i) => (
                    <Typography key={i} variant="body2" color="text.secondary" sx={{ position: 'relative',
                      '&::before': { content: '""', position: 'absolute', left: -14, top: 8, width: 4, height: 4, borderRadius: '50%', bgcolor: 'text.disabled' }
                    }}>
                      {item}
                    </Typography>
                  ))}
                </Box>
              )}
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default RiskSummary;
