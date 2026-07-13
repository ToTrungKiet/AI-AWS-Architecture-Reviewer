import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import { alpha } from '@mui/material/styles';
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

const settingsBodyFont =
  '"Inter", "Segoe UI Variable Text", "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif';

const settingsDisplayFont =
  '"Manrope", "Segoe UI Variable Display", "Segoe UI", "Inter", "Roboto", sans-serif';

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
          title:
            t('settings.resetPrefs') ||
            'Reset Preferences',
          message:
            t('settings.resetPrefsMsg') ||
            'Are you sure you want to reset all preferences to their default values?',
          confirmLabel:
            t('settings.reset') || 'Reset',
        };

      case 'CLEAR_CACHE':
        return {
          title:
            t('settings.clearCache') ||
            'Clear Local Cache',
          message:
            t('settings.clearCacheMsg') ||
            'Are you sure you want to clear the local cache? This will remove locally stored review history.',
          confirmLabel:
            t('settings.clearCache') ||
            'Clear Cache',
        };

      case 'RESTORE_DEFAULTS':
        return {
          title:
            t('settings.factoryReset') ||
            'Factory Reset',
          message:
            t('settings.factoryResetMsg') ||
            'Are you absolutely sure? This will restore all settings and clear all local data.',
          confirmLabel:
            t('settings.factoryReset') ||
            'Factory Reset',
        };

      default:
        return {
          title: '',
          message: '',
          confirmLabel: '',
        };
    }
  };

  const dialogDetails = getConfirmDialogDetails();

  return (
    <Box sx={pageRootSx}>
      <Box sx={pageContainerSx}>
        <Box sx={themeScopeSx}>
          <PageHeader
            title={t('settings.pageTitle')}
            subtitle={t('settings.pageSubtitle')}
            breadcrumbs={[
              {
                label:
                  t('navigation.dashboard') || 'Home',
                href: ROUTES.DASHBOARD,
              },
              {
                label:
                  t('navigation.settings') || 'Settings',
              },
            ]}
          />

          <Grid
            container
            spacing={{
              xs: 2,
              md: 2.5,
            }}
            alignItems="flex-start"
          >
            <Grid item xs={12} lg={7}>
              <Stack spacing={2.25}>
                <AppearanceSettings
                  settings={settings.appearance}
                  onChange={handleAppearanceChange}
                />

                <PreferencesSettings
                  settings={settings.preferences}
                  onChange={handlePreferenceChange}
                />

                <NotificationSettings
                  settings={settings.notifications}
                  onChange={handleNotificationChange}
                />

                <DangerZone
                  onRequestAction={requestDangerAction}
                />
              </Stack>
            </Grid>

            <Grid item xs={12} lg={5}>
              <Stack
                spacing={2.25}
                sx={{
                  position: {
                    lg: 'sticky',
                  },
                  top: {
                    lg: 24,
                  },
                }}
              >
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
            cancelLabel={
              t('common.cancel') || 'Cancel'
            }
            severity="error"
            onConfirm={executeDangerAction}
            onCancel={cancelDangerAction}
          />
        </Box>
      </Box>
    </Box>
  );
};

const pageRootSx = {
  minHeight: '100vh',

  pb: {
    xs: 4,
    md: 6,
  },

  bgcolor: 'background.default',
  color: 'text.primary',
  fontFamily: settingsBodyFont,
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale',
  textRendering: 'optimizeLegibility',

  backgroundImage: (theme) =>
    `radial-gradient(circle at 0% 0%, ${alpha(
      theme.palette.secondary.main,
      theme.palette.mode === 'dark' ? 0.1 : 0.055
    )} 0%, transparent 30%),
    radial-gradient(circle at 100% 10%, ${alpha(
      theme.palette.primary.main,
      theme.palette.mode === 'dark' ? 0.12 : 0.07
    )} 0%, transparent 26%)`,
};

const pageContainerSx = {
  width: '100%',
  maxWidth: 1440,
  mx: 'auto',

  px: {
    xs: 2,
    sm: 3,
    md: 4,
  },
};

const themeScopeSx = {
  color: 'text.primary',
  fontFamily: settingsBodyFont,

  /* Đồng bộ font nội dung */
  '& .MuiTypography-body1, & .MuiTypography-body2, & .MuiTypography-caption, & .MuiLink-root, & .MuiBreadcrumbs-root, & .MuiInputBase-root, & .MuiFormLabel-root, & .MuiFormControlLabel-label, & .MuiChip-root, & .MuiSelect-select, & .MuiTab-root, & .MuiDialogContentText-root, & p, & span, & a, & input, & textarea, & label':
    {
      fontFamily: `${settingsBodyFont} !important`,
      fontFeatureSettings: '"kern" 1, "liga" 1, "calt" 1',
    },

  /* Đồng bộ font tiêu đề và nút */
  '& h1, & h2, & h3, & h4, & h5, & h6, & .MuiTypography-h1, & .MuiTypography-h2, & .MuiTypography-h3, & .MuiTypography-h4, & .MuiTypography-h5, & .MuiTypography-h6, & .MuiButton-root, & .MuiCardHeader-title, & .MuiDialogTitle-root':
    {
      fontFamily: `${settingsDisplayFont} !important`,
      fontFeatureSettings: '"kern" 1, "liga" 1',
    },

  /* PageHeader */
  '& .MuiBreadcrumbs-root, & .MuiBreadcrumbs-root a': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
  },

  '& .MuiBreadcrumbs-separator': {
    color: (theme) =>
      `${theme.palette.text.disabled} !important`,
  },

  '& .MuiBreadcrumbs-root, & .MuiBreadcrumbs-root .MuiTypography-root, & .MuiBreadcrumbs-root .MuiLink-root':
    {
      fontSize: {
        xs: '0.9rem',
        md: '0.96rem',
      },
    },

  '& h1, & h2, & .MuiTypography-h1, & .MuiTypography-h2':
    {
      fontWeight: '800 !important',
      letterSpacing: '-0.035em',
      lineHeight: 1.16,
    },

  /* Paper và Card */
  '& .MuiPaper-root, & .MuiCard-root': {
    backgroundImage: 'none !important',

    bgcolor: (theme) =>
      `${theme.palette.background.paper} !important`,

    color: (theme) =>
      `${theme.palette.text.primary} !important`,

    border: '1px solid',

    borderColor: (theme) =>
      `${theme.palette.divider} !important`,

    borderRadius: '18px !important',

    boxShadow: (theme) =>
      theme.palette.mode === 'dark'
        ? '0 18px 54px rgba(0, 0, 0, 0.25)'
        : '0 18px 54px rgba(15, 23, 42, 0.07)',
  },

  /* Typography chính */
  '& .MuiTypography-root': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
    textRendering: 'optimizeLegibility',
  },

  /* Typography phụ */
  '& .MuiTypography-body2, & .MuiTypography-caption, & .MuiTypography-colorTextSecondary':
    {
      color: (theme) =>
        `${theme.palette.text.secondary} !important`,
      letterSpacing: '-0.004em',
      lineHeight: 1.55,
    },

  /* Heading/label HTML thường */
  '& h1, & h2, & h3, & h4, & h5, & h6, & label': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
  },

  '& h3, & h4, & h5, & h6, & .MuiTypography-h3, & .MuiTypography-h4, & .MuiTypography-h5, & .MuiTypography-h6':
    {
      fontWeight: '750 !important',
      letterSpacing: '-0.025em',
      lineHeight: 1.22,
    },

  '& p': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
  },

  /* List, card header */
  '& .MuiListItemText-primary, & .MuiCardHeader-title': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
    fontFamily: `${settingsDisplayFont} !important`,
    fontWeight: '750 !important',
    letterSpacing: '-0.018em',
  },

  '& .MuiListItemText-secondary, & .MuiCardHeader-subheader': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
    fontFamily: `${settingsBodyFont} !important`,
    letterSpacing: '-0.004em',
  },

  /* Button */
  '& .MuiButton-root': {
    minHeight: 42,
    borderRadius: '12px',
    textTransform: 'none',
    fontWeight: 750,
    fontFamily: `${settingsDisplayFont} !important`,
    letterSpacing: '-0.01em',
  },

  '& .MuiButton-contained': {
    color: (theme) =>
      `${theme.palette.primary.contrastText} !important`,
  },

  '& .MuiButton-contained .MuiSvgIcon-root': {
    color: 'inherit !important',
  },

  '& .MuiButton-outlined': {
    color: (theme) =>
      `${theme.palette.mode === 'dark'
        ? theme.palette.common.white
        : theme.palette.text.primary} !important`,

    borderColor: (theme) =>
      `${theme.palette.mode === 'dark'
        ? alpha(theme.palette.common.white, 0.34)
        : theme.palette.divider} !important`,
  },

  '& .MuiButton-outlined:hover': {
    bgcolor: (theme) =>
      theme.palette.mode === 'dark'
        ? alpha(theme.palette.common.white, 0.08)
        : alpha(theme.palette.common.black, 0.04),

    borderColor: (theme) =>
      `${theme.palette.mode === 'dark'
        ? alpha(theme.palette.common.white, 0.62)
        : theme.palette.text.primary} !important`,
  },

  '& .MuiButton-outlined .MuiSvgIcon-root': {
    color: 'inherit !important',
  },

  /* Danger zone */
  '& .MuiButton-colorError': {
    color: (theme) =>
      `${theme.palette.mode === 'dark'
        ? theme.palette.error.light
        : theme.palette.error.main} !important`,

    borderColor: (theme) =>
      `${theme.palette.error.main} !important`,
  },

  '& .MuiButton-colorError:hover': {
    bgcolor: (theme) =>
      alpha(
        theme.palette.error.main,
        theme.palette.mode === 'dark' ? 0.14 : 0.08
      ),
  },

  /* Input */
  '& .MuiInputBase-root': {
    bgcolor: 'background.paper',
    color: 'text.primary',
    borderRadius: '12px',
    fontFamily: settingsBodyFont,
  },

  '& .MuiInputBase-input': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
  },

  '& .MuiInputBase-input::placeholder': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
    opacity: 1,
  },

  '& .MuiInputLabel-root, & .MuiFormLabel-root': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
  },

  '& .MuiInputLabel-root.Mui-focused, & .MuiFormLabel-root.Mui-focused':
    {
      color: (theme) =>
        `${theme.palette.primary.main} !important`,
    },

  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: (theme) =>
      `${theme.palette.divider} !important`,
  },

  '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline':
    {
      borderColor: (theme) =>
        `${theme.palette.text.secondary} !important`,
    },

  '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline':
    {
      borderColor: (theme) =>
        `${theme.palette.primary.main} !important`,
    },

  /* FormControlLabel */
  '& .MuiFormControlLabel-label': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
    fontFamily: `${settingsBodyFont} !important`,
    letterSpacing: '-0.004em',
  },

  '& .MuiFormControlLabel-label.Mui-disabled': {
    color: (theme) =>
      `${theme.palette.text.disabled} !important`,
  },

  /* Select */
  '& .MuiSelect-select': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
  },

  '& .MuiSelect-icon': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
  },

  /* Switch */
  '& .MuiSwitch-track': {
    bgcolor: (theme) =>
      `${theme.palette.mode === 'dark'
        ? alpha(theme.palette.common.white, 0.28)
        : alpha(theme.palette.common.black, 0.24)} !important`,
    opacity: '1 !important',
  },

  '& .MuiSwitch-switchBase': {
    color: (theme) =>
      `${theme.palette.mode === 'dark'
        ? theme.palette.grey[300]
        : theme.palette.grey[100]} !important`,
  },

  '& .MuiSwitch-switchBase.Mui-checked': {
    color: (theme) =>
      `${theme.palette.primary.main} !important`,
  },

  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track':
    {
      bgcolor: (theme) =>
        `${theme.palette.primary.main} !important`,
      opacity: '0.55 !important',
    },

  /* Checkbox/Radio */
  '& .MuiCheckbox-root, & .MuiRadio-root': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
  },

  '& .MuiCheckbox-root.Mui-checked, & .MuiRadio-root.Mui-checked':
    {
      color: (theme) =>
        `${theme.palette.primary.main} !important`,
    },

  /* Tabs */
  '& .MuiTab-root': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
    fontFamily: `${settingsDisplayFont} !important`,
    fontWeight: '700 !important',
    letterSpacing: '-0.01em',
    textTransform: 'none',
  },

  '& .MuiTab-root.Mui-selected': {
    color: (theme) =>
      `${theme.palette.primary.main} !important`,
  },

  '& .MuiTabs-indicator': {
    bgcolor: (theme) =>
      `${theme.palette.primary.main} !important`,
  },

  /* Chip */
  '& .MuiChip-root': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,

    borderColor: (theme) =>
      `${theme.palette.divider} !important`,

    fontFamily: `${settingsBodyFont} !important`,
    fontWeight: 700,
    letterSpacing: '-0.004em',
  },

  '& .MuiChip-label': {
    color: 'inherit !important',
  },

  /* Divider */
  '& .MuiDivider-root': {
    borderColor: (theme) =>
      `${theme.palette.divider} !important`,
  },

  /* Icons */
  '& .MuiSvgIcon-root': {
    color: 'inherit',
  },

  '& .MuiIconButton-root': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
  },

  '& .MuiIconButton-root:hover': {
    bgcolor: 'action.hover',
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
  },

  /* Alert */
  '& .MuiAlert-root': {
    backgroundImage: 'none !important',
  },

  '& .MuiAlert-root .MuiTypography-root': {
    color: 'inherit !important',
  },

  /* Dialog */
  '& .MuiDialog-paper': {
    bgcolor: (theme) =>
      `${theme.palette.background.paper} !important`,

    color: (theme) =>
      `${theme.palette.text.primary} !important`,
  },

  '& .MuiDialogTitle-root': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
    fontFamily: `${settingsDisplayFont} !important`,
    fontWeight: '800 !important',
    letterSpacing: '-0.025em',
  },

  '& .MuiDialogContentText-root': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
    fontFamily: `${settingsBodyFont} !important`,
    lineHeight: 1.65,
    letterSpacing: '-0.004em',
  },

  '& .MuiDialogActions-root': {
    borderColor: (theme) =>
      `${theme.palette.divider} !important`,
  },

  /* Tooltip */
  '& .MuiTooltip-tooltip': {
    bgcolor: (theme) =>
      `${theme.palette.grey[900]} !important`,
    color: '#FFFFFF !important',
    fontFamily: `${settingsBodyFont} !important`,
    letterSpacing: '-0.004em',
  },
};

export default SettingsPage;
