import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { PRIORITY_CONFIG, PILLAR_COLORS } from '../constants/reportData';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * RecommendationList
 * Displays detailed, prioritized architectural recommendations.
 */
const RecommendationList = ({ recommendations }) => {
  const { t } = useLanguage();
  // Sort recommendations by priority order (Critical -> Low)
  const sorted = [...recommendations].sort((a, b) => {
    const orderA = PRIORITY_CONFIG[a.priority]?.order ?? 99;
    const orderB = PRIORITY_CONFIG[b.priority]?.order ?? 99;
    return orderA - orderB;
  });

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h6" fontWeight={700}>{t('report.actionableRecommendations')}</Typography>
        <Chip label={`${recommendations.length} ${t('common.items')}`} size="small" />
      </Box>

      <Grid container spacing={2}>
        {sorted.map((rec) => {
          const prioCfg = PRIORITY_CONFIG[rec.priority] || PRIORITY_CONFIG.LOW;
          const pillarColor = PILLAR_COLORS[rec.category] || 'default';

          return (
            <Grid size={{ xs: 12 }} key={rec.id}>
              <Card sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'space-between', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                      {prioCfg.order <= 1 ? (
                        <PriorityHighIcon sx={{ color: `${prioCfg.color}.main`, mt: 0.25 }} />
                      ) : (
                        <TrendingUpIcon sx={{ color: 'text.secondary', mt: 0.25 }} />
                      )}
                      <Box>
                        <Typography variant="subtitle1" fontWeight={700}>{rec.title}</Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                          <Chip label={t(`risk.${prioCfg.label.toLowerCase()}`)} size="small" color={prioCfg.color} sx={{ height: 20, fontSize: '0.7rem', fontWeight: 700 }} />
                          <Typography variant="caption" color="text.secondary">•</Typography>
                          <Typography variant="caption" color={`${pillarColor}.main`} fontWeight={600}>{rec.category}</Typography>
                          <Typography variant="caption" color="text.secondary">•</Typography>
                          <Typography variant="caption" color="text.secondary">{t('report.affects')}: {rec.affectedService}</Typography>
                        </Box>
                      </Box>
                    </Box>
                    <Chip label={rec.status} size="small" variant="outlined" sx={{ fontWeight: 600 }} />
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 7 }}>
                      <Typography variant="body2" color="text.secondary" fontWeight={600} gutterBottom>
                        {t('report.issueDesc')}
                      </Typography>
                      <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                        {rec.description}
                      </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, md: 5 }}>
                      <Box sx={{ p: 2, bgcolor: 'action.hover', borderRadius: 2, height: '100%' }}>
                        <Typography variant="body2" color="text.secondary" fontWeight={600} gutterBottom>
                          {t('report.expectedImpact')}
                        </Typography>
                        <Typography variant="body2" fontWeight={500} color="primary.main">
                          {rec.expectedImpact}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default RecommendationList;
