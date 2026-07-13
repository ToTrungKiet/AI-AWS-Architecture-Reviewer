import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import PillarCard from './PillarCard';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * WellArchitectedSection
 * Wrapper that renders all six pillar cards.
 */
const WellArchitectedSection = ({ pillars }) => {
  const { t } = useLanguage();
  const safePillars = Array.isArray(pillars) ? pillars : [];

  if (safePillars.length === 0) return null;

  return (
    <Box>
      <Typography variant="h6" fontWeight={700} gutterBottom sx={{ mb: 2 }}>
        {t('report.wellArchitectedAssessment')}
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
        {safePillars.map((pillar) => (
          <PillarCard key={pillar?.id || Math.random()} pillar={pillar} />
        ))}
      </Box>
    </Box>
  );
};

export default WellArchitectedSection;
