import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import InfoIcon from '@mui/icons-material/Info';
import SectionCard from './SectionCard';
import { ABOUT_PROJECT } from '../constants/settingsData';
import { useLanguage } from '../../../contexts/LanguageContext';

const AboutProject = () => {
  const { t } = useLanguage();
  return (
    <SectionCard
      title={t('settings.aboutProject')}
      description={t('settings.aboutProjectDesc')}
      icon={<InfoIcon />}
    >
      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" color="text.secondary" fontWeight={600} gutterBottom>
          {t('settings.desc') || 'Description'}
        </Typography>
        <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
          {t('settings.aboutDescValue') || ABOUT_PROJECT.description}
        </Typography>
      </Box>

      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" color="text.secondary" fontWeight={600} gutterBottom>
          {t('settings.purpose') || 'Purpose'}
        </Typography>
        <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
          {t('settings.aboutPurposeValue') || ABOUT_PROJECT.purpose}
        </Typography>
      </Box>

      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" color="text.secondary" fontWeight={600} gutterBottom>
          {t('settings.bedrockRole') || 'Amazon Bedrock Role'}
        </Typography>
        <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
          {t('settings.aboutBedrockValue') || ABOUT_PROJECT.bedrockRole}
        </Typography>
      </Box>

      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" color="text.secondary" fontWeight={600} gutterBottom>
          {t('settings.waRole') || 'Well-Architected Role'}
        </Typography>
        <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
          {t('settings.aboutWaValue') || ABOUT_PROJECT.wellArchitectedRole}
        </Typography>
      </Box>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'action.hover', border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="caption" color="text.secondary" fontWeight={600} display="block">
              {t('settings.version')}
            </Typography>
            <Typography variant="body2" fontWeight={700}>
              {ABOUT_PROJECT.version}
            </Typography>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'action.hover', border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="caption" color="text.secondary" fontWeight={600} display="block">
              {t('settings.license')}
            </Typography>
            <Typography variant="body2" fontWeight={700}>
              {ABOUT_PROJECT.license}
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </SectionCard>
  );
};

export default AboutProject;
