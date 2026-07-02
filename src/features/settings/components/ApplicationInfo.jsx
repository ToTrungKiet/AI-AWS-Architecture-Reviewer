import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import BuildIcon from '@mui/icons-material/Build';
import SectionCard from './SectionCard';
import { APPLICATION_INFO } from '../constants/settingsData';
import { useLanguage } from '../../../contexts/LanguageContext';

const ApplicationInfo = () => {
  const { t } = useLanguage();
  const infoItems = [
    { label: t('settings.applicationName') || 'Application Name', value: APPLICATION_INFO.name },
    { label: t('settings.version') || 'Version', value: APPLICATION_INFO.version },
    { label: t('settings.frontendVersion') || 'Frontend Version', value: APPLICATION_INFO.frontendVersion },
    { label: t('settings.reactVersion') || 'React Version', value: APPLICATION_INFO.reactVersion },
    { label: t('settings.materialUiVersion') || 'Material UI Version', value: APPLICATION_INFO.muiVersion },
    { label: t('settings.environment') || 'Environment', value: APPLICATION_INFO.environment },
    { label: t('settings.buildDate') || 'Build Date', value: APPLICATION_INFO.buildDate },
    { label: t('settings.architecturePattern') || 'Architecture Pattern', value: APPLICATION_INFO.architecturePattern },
    { label: t('settings.implementationTeam') || 'Implementation Team', value: APPLICATION_INFO.implementationTeam },
  ];

  return (
    <SectionCard
      title={t('settings.appInfo')}
      description={t('settings.appInfoDesc')}
      icon={<BuildIcon />}
    >
      <Grid container spacing={2}>
        {infoItems.map((item) => (
          <Grid size={{ xs: 12, sm: 6 }} key={item.label}>
            <Box sx={{ 
              p: 2, 
              borderRadius: 2, 
              bgcolor: 'action.hover', 
              border: '1px solid', 
              borderColor: 'divider' 
            }}>
              <Typography variant="caption" color="text.secondary" fontWeight={600} display="block">
                {item.label}
              </Typography>
              <Typography variant="body2" fontWeight={700}>
                {item.value}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </SectionCard>
  );
};

export default ApplicationInfo;
