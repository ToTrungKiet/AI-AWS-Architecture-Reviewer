import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import Chip from '@mui/material/Chip';
import { getScoreGrade } from '../../history/constants/historyData';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * OverallScore
 * Large circular score indicator with grade label and description.
 */
const OverallScore = ({ score, description }) => {
  const { t } = useLanguage();
  const getGrade = (s) => {
    if (s >= 80) return { label: 'Tốt', color: 'success' };
    if (s >= 60) return { label: 'Cần cải thiện', color: 'warning' };
    return { label: 'Rủi ro', color: 'error' };
  };
  const grade = getGrade(score);

  return (
    <Card
      sx={{
        borderRadius: 4,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: 'none',
        height: '100%',
      }}
    >
      <CardContent
        sx={{
          p: { xs: 3, md: 4 },
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2,
          textAlign: 'center',
          height: '100%',
        }}
      >
        <Typography variant="h6" fontWeight={700}>{t('report.overallScore')}</Typography>

        {/* Large circular indicator */}
        <Box sx={{ position: 'relative', display: 'inline-flex' }}>
          <CircularProgress
            variant="determinate"
            value={score}
            size={140}
            thickness={4}
            color={grade.color}
          />
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography variant="h3" fontWeight={800} color={`${grade.color}.main`} sx={{ lineHeight: 1 }}>
              {score}
            </Typography>
            <Typography variant="caption" color="text.secondary">/ 100</Typography>
          </Box>
        </Box>

        <Chip
          label={grade.label}
          color={grade.color}
          sx={{ fontWeight: 700, fontSize: '0.9rem', px: 2, borderRadius: 2 }}
        />

        {description && (
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 260 }}>
            {description}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default OverallScore;
