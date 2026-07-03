import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * AIAnalysisSummary
 * Executive summary card — mirrors the output of an Amazon Bedrock analysis.
 */
const AIAnalysisSummary = ({ summary }) => {
  const { t } = useLanguage();
  return (
  <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
    <CardContent sx={{ p: { xs: 3, md: 4 } }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
        <AutoAwesomeIcon sx={{ color: 'primary.main' }} />
        <Typography variant="h6" fontWeight={700}>{t('report.aiSummaryTitle')}</Typography>
        <Chip label={t('report.poweredByBedrock')} size="small" color="primary" variant="outlined" sx={{ ml: 'auto', fontWeight: 600 }} />
      </Box>
      <Divider sx={{ mb: 3 }} />

      {/* Overall assessment */}
      <Box
        sx={{
          p: 2.5,
          borderRadius: 2,
          bgcolor: 'action.hover',
          border: '1px solid',
          borderColor: 'divider',
          mb: 3,
        }}
      >
        <Typography variant="body2" color="text.secondary" fontWeight={600} gutterBottom>
          {t('report.overallAssessment')}
        </Typography>
        <Typography variant="body1" color="text.primary" sx={{ lineHeight: 1.7 }}>
          {summary.assessment}
        </Typography>
      </Box>

      {/* Strengths / Weaknesses side-by-side */}
      <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', mb: 3 }}>
        <Box sx={{ flex: 1, minWidth: 240 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 1.5 }}>
            <CheckCircleIcon sx={{ fontSize: 18, color: 'success.main' }} />
            <Typography variant="body2" fontWeight={700} color="success.main">{t('report.strengths')}</Typography>
          </Box>
          <Stack spacing={1}>
            {summary.strengths.map((s, i) => (
              <Typography key={i} variant="body2" color="text.secondary" sx={{ pl: 2.5, position: 'relative',
                '&::before': { content: '"·"', position: 'absolute', left: 8, color: 'success.main', fontWeight: 700 }
              }}>
                {s}
              </Typography>
            ))}
          </Stack>
        </Box>

        <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', md: 'block' } }} />

        <Box sx={{ flex: 1, minWidth: 240 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 1.5 }}>
            <WarningIcon sx={{ fontSize: 18, color: 'warning.main' }} />
            <Typography variant="body2" fontWeight={700} color="warning.main">{t('report.weaknesses')}</Typography>
          </Box>
          <Stack spacing={1}>
            {summary.weaknesses.map((w, i) => (
              <Typography key={i} variant="body2" color="text.secondary" sx={{ pl: 2.5, position: 'relative',
                '&::before': { content: '"·"', position: 'absolute', left: 8, color: 'warning.main', fontWeight: 700 }
              }}>
                {w}
              </Typography>
            ))}
          </Stack>
        </Box>
      </Box>

      <Divider sx={{ mb: 3 }} />

      {/* Top improvements */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 1.5 }}>
        <TrendingUpIcon sx={{ fontSize: 18, color: 'primary.main' }} />
        <Typography variant="body2" fontWeight={700} color="primary.main">{t('report.priorityImprovements')}</Typography>
      </Box>
      <Stack spacing={1} sx={{ mb: 2.5 }}>
        {summary.topImprovements.map((item, i) => (
          <Box key={i} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
            <Chip label={i + 1} size="small" color="primary" sx={{ fontWeight: 700, minWidth: 28, height: 22, borderRadius: 1 }} />
            <Typography variant="body2" color="text.secondary">{item}</Typography>
          </Box>
        ))}
      </Stack>

      <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'success.main', opacity: 0.85 }}>
        <Typography variant="caption" fontWeight={600} color="white">
          {summary.estimatedImprovementImpact}
        </Typography>
      </Box>
    </CardContent>
  </Card>
  );
};

export default AIAnalysisSummary;
