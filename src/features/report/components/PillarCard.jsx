import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import { useLanguage } from '../../../contexts/LanguageContext';

const STATUS_COLORS = { EXCELLENT: 'success', GOOD: 'info', FAIR: 'warning', POOR: 'error' };

/**
 * PillarCard
 * Reusable expandable card for an AWS Well-Architected Pillar.
 */
const PillarCard = ({ pillar }) => {
  const { t } = useLanguage();
  return (
    <Accordion
      disableGutters
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: '16px !important',
        mb: 2,
        '&:before': { display: 'none' }, // Remove default MUI divider line
        boxShadow: 'none',
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        sx={{ px: 3, py: 1 }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', pr: 2 }}>
          <Typography variant="subtitle1" fontWeight={700}>{pillar.name}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="body2" fontWeight={700}>
              {t('history.colScore') || 'Score'}: <Typography component="span" color={`${STATUS_COLORS[pillar.status] || 'default'}.main`} fontWeight={800}>{pillar.score}</Typography>
            </Typography>
            <Chip
              label={t(`report.grade${pillar.status.charAt(0) + pillar.status.slice(1).toLowerCase()}`) || pillar.status}
              color={STATUS_COLORS[pillar.status] || 'default'}
              size="small"
              sx={{ fontWeight: 700, borderRadius: 1 }}
            />
          </Box>
        </Box>
      </AccordionSummary>
      <AccordionDetails sx={{ px: 3, pb: 3, pt: 0 }}>
        <Stack spacing={3}>
          {/* Strengths */}
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <CheckCircleIcon sx={{ fontSize: 18, color: 'success.main' }} />
              <Typography variant="body2" fontWeight={700}>{t('report.strengths')}</Typography>
            </Box>
            <Stack spacing={1}>
              {pillar.strengths.map((s, i) => (
                <Typography key={i} variant="body2" color="text.secondary" sx={{ pl: 3, position: 'relative',
                  '&::before': { content: '"·"', position: 'absolute', left: 10, color: 'success.main', fontWeight: 700 }
                }}>
                  {s}
                </Typography>
              ))}
            </Stack>
          </Box>

          {/* Weaknesses */}
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <WarningIcon sx={{ fontSize: 18, color: 'warning.main' }} />
              <Typography variant="body2" fontWeight={700}>{t('report.areasForImprovement')}</Typography>
            </Box>
            <Stack spacing={1}>
              {pillar.weaknesses.map((w, i) => (
                <Typography key={i} variant="body2" color="text.secondary" sx={{ pl: 3, position: 'relative',
                  '&::before': { content: '"·"', position: 'absolute', left: 10, color: 'warning.main', fontWeight: 700 }
                }}>
                  {w}
                </Typography>
              ))}
            </Stack>
          </Box>

          {/* Recommendations */}
          <Box sx={{ p: 2, bgcolor: 'action.hover', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <LightbulbIcon sx={{ fontSize: 18, color: 'primary.main' }} />
              <Typography variant="body2" fontWeight={700}>{t('report.pillarRecommendations')}</Typography>
            </Box>
            <Stack spacing={1}>
              {pillar.recommendations.map((r, i) => (
                <Typography key={i} variant="body2" color="text.primary" sx={{ pl: 3, position: 'relative',
                  '&::before': { content: '""', position: 'absolute', left: 10, top: 8, width: 4, height: 4, borderRadius: '50%', bgcolor: 'primary.main' }
                }}>
                  {r}
                </Typography>
              ))}
            </Stack>
          </Box>
        </Stack>
      </AccordionDetails>
    </Accordion>
  );
};

export default PillarCard;
