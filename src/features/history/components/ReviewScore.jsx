import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { getScoreGrade } from '../constants/historyData';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * ReviewScore
 * Displays a numeric score with a translated colored label chip.
 * Returns a dash when score is 0 (failed / processing).
 */
const ReviewScore = ({ score }) => {
  const { t } = useLanguage();

  if (!score || score === 0) {
    return (
      <Typography variant="body2" color="text.disabled" align="center">
        —
      </Typography>
    );
  }

  const grade = getScoreGrade(score);
  // grade.key is e.g. 'excellent', 'good', 'fair', 'poor'
  const label = t(`score.${grade.key}`);

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Typography variant="body2" fontWeight={700} color={`${grade.color}.main`}>
        {score}
      </Typography>
      <Chip
        label={label}
        color={grade.color}
        size="small"
        sx={{ fontWeight: 600, borderRadius: 1, height: 20, fontSize: '0.7rem' }}
      />
    </Box>
  );
};

export default ReviewScore;
