import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { useLanguage } from '../../../contexts/LanguageContext';

const PRIORITY_COLORS = {
  High: 'error',
  Medium: 'warning',
  Low: 'info',
};

const getPriorityColor = (priority) => {
  const p = String(priority || '').toLowerCase();
  if (p === 'high' || p === 'critical') return 'error';
  if (p === 'medium') return 'warning';
  return 'info';
};

const getPriorityOrder = (priority) => {
  const p = String(priority || '').toLowerCase();
  if (p === 'high' || p === 'critical') return 1;
  if (p === 'medium') return 2;
  return 3;
};

/**
 * RecommendationList
 * Displays detailed, prioritized architectural recommendations.
 */
const RecommendationList = ({ recommendations }) => {
  const { t } = useLanguage();
  const safeRecs = Array.isArray(recommendations) ? recommendations : [];

  if (safeRecs.length === 0) {
    return (
      <Box>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
          {t('report.actionableRecommendations') || 'Actionable Recommendations'}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {t('common.noDataAvailable') || 'No recommendations available yet.'}
        </Typography>
      </Box>
    );
  }

  const sorted = [...safeRecs].sort((a, b) => getPriorityOrder(a?.priority) - getPriorityOrder(b?.priority));

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h6" fontWeight={700}>{t('report.actionableRecommendations') || 'Khuyến nghị'}</Typography>
        <Chip label={`${safeRecs.length} mục`} size="small" />
      </Box>

      <Grid container spacing={2}>
        {sorted.map((rec, idx) => {
          const priority = rec?.priority || 'Low';
          const color = getPriorityColor(priority);

          return (
            <Grid size={{ xs: 12 }} key={idx}>
              <Card sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'space-between', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                      {color === 'error' ? (
                        <PriorityHighIcon sx={{ color: `${color}.main`, mt: 0.25 }} />
                      ) : (
                        <TrendingUpIcon sx={{ color: 'text.secondary', mt: 0.25 }} />
                      )}
                      <Box>
                        <Chip
                          label={priority}
                          size="small"
                          color={color}
                          sx={{ height: 20, fontSize: '0.7rem', fontWeight: 700, mb: 1 }}
                        />
                        <Typography variant="subtitle1" fontWeight={700}>
                           {rec?.recommendation || 'Untitled Recommendation'}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  <Box sx={{ p: 2, bgcolor: 'action.hover', borderRadius: 2 }}>
                    <Typography variant="body2" color="text.secondary" fontWeight={600} gutterBottom>
                      Lý do (Reason)
                    </Typography>
                    <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                      {rec?.reason || 'N/A'}
                    </Typography>
                  </Box>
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
