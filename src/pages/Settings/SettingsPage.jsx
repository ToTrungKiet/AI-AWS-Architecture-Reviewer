import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import PageHeader from '../../components/PageHeader/PageHeader';
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog';
import AppearanceSettings from '../../features/settings/components/AppearanceSettings';
import PreferencesSettings from '../../features/settings/components/PreferencesSettings';
import NotificationSettings from '../../features/settings/components/NotificationSettings';
import ApplicationInfo from '../../features/settings/components/ApplicationInfo';
import AboutProject from '../../features/settings/components/AboutProject';
import SystemStatus from '../../features/settings/components/SystemStatus';
import DangerZone from '../../features/settings/components/DangerZone';
import useSettings from '../../features/settings/hooks/useSettings';
import { ROUTES } from '../../constants/routes';
import { useLanguage } from '../../contexts/LanguageContext';

const SettingsPage = () => {
  const {
    settings,
    confirmDialog,
    handleAppearanceChange,
    handlePreferenceChange,
    handleNotificationChange,
    requestDangerAction,
    cancelDangerAction,
    executeDangerAction,
  } = useSettings();
  const { t } = useLanguage();

  const getConfirmDialogDetails = () => {
    switch (confirmDialog.action) {
      case 'RESET_PREFERENCES':
        return {
          title: t('settings.resetPrefs') || 'Reset Preferences',
          message: t('settings.resetPrefsMsg') || 'Are you sure you want to reset all preferences to their default values?',
          confirmLabel: t('settings.reset') || 'Reset',
        };
      case 'CLEAR_CACHE':
        return {
          title: t('settings.clearCache') || 'Clear Local Cache',
          message: t('settings.clearCacheMsg') || 'Are you sure you want to clear the local cache? This will remove locally stored review history.',
          confirmLabel: t('settings.clearCache') || 'Clear Cache',
        };
      case 'RESTORE_DEFAULTS':
        return {
          title: t('settings.factoryReset') || 'Factory Reset',
          message: t('settings.factoryResetMsg') || 'Are you absolutely sure? This will restore all settings and clear all local data.',
          confirmLabel: t('settings.factoryReset') || 'Factory Reset',
        };
      default:
        return { title: '', message: '', confirmLabel: '' };
    }
  };

  const dialogDetails = getConfirmDialogDetails();

  return (
    <Box>
      <PageHeader
        title={t('settings.pageTitle')}
        subtitle={t('settings.pageSubtitle')}
        breadcrumbs={[
          { label: t('navigation.dashboard') || 'Home', href: ROUTES.DASHBOARD },
          { label: t('navigation.settings') || 'Settings' },
        ]}
      />

      <Grid container spacing={4}>
        {/* Left Column: User configuration */}
        <Grid size={{ xs: 12, lg: 7 }}>
          <Stack spacing={4}>
            <AppearanceSettings settings={settings.appearance} onChange={handleAppearanceChange} />
            <PreferencesSettings settings={settings.preferences} onChange={handlePreferenceChange} />
            <NotificationSettings settings={settings.notifications} onChange={handleNotificationChange} />
            <DangerZone onRequestAction={requestDangerAction} />
          </Stack>
        </Grid>

        {/* Right Column: Information and Status */}
        <Grid size={{ xs: 12, lg: 5 }}>
          <Stack spacing={4}>
            <SystemStatus />
            <ApplicationInfo />
            <AboutProject />
          </Stack>
        </Grid>
      </Grid>

      <ConfirmDialog
        open={confirmDialog.open}
        title={dialogDetails.title}
        message={dialogDetails.message}
        confirmLabel={dialogDetails.confirmLabel}
        cancelLabel={t('common.cancel') || 'Cancel'}
        severity="error"
        onConfirm={executeDangerAction}
        onCancel={cancelDangerAction}
      />
    </Box>
  );
};

export default SettingsPage;
