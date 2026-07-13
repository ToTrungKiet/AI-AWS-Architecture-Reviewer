import Box from '@mui/material/Box';
import { alpha } from '@mui/material/styles';
import PageHeader from '../../components/PageHeader/PageHeader';
import UploadCard from '../../features/upload/components/UploadCard';
import useUpload from '../../features/upload/hooks/useUpload';
import { ROUTES } from '../../constants/routes';
import { useLanguage } from '../../contexts/LanguageContext';

const uploadBodyFont =
  '"Inter", "Segoe UI Variable Text", "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif';

const uploadDisplayFont =
  '"Manrope", "Segoe UI Variable Display", "Segoe UI", "Inter", "Roboto", sans-serif';

const UploadPage = () => {
  const { t } = useLanguage();

  const {
    file,
    validationError,
    apiError,
    isNetworkError,
    status,
    progress,
    isUploading,
    isCompleted,
    isFailed,
    canUpload,
    selectFile,
    clearFile,
    startUpload,
    retryUpload,
  } = useUpload();

  return (
    <Box sx={pageRootSx}>
      <Box sx={pageContainerSx}>
        <Box sx={themeScopeSx}>
          <PageHeader
            title={t('upload.pageTitle')}
            subtitle={t('upload.pageSubtitle')}
            breadcrumbs={[
              {
                label: t('navigation.dashboard') || 'Home',
                href: ROUTES.DASHBOARD,
              },
              {
                label:
                  t('navigation.uploadDiagram') ||
                  'Upload Diagram',
              },
            ]}
          />

          <Box sx={uploadFrameSx}>
            <Box sx={uploadGlowSx} />

            <Box sx={uploadContentSx}>
              <UploadCard
                file={file}
                validationError={validationError}
                apiError={apiError}
                isNetworkError={isNetworkError}
                status={status}
                progress={progress}
                isUploading={isUploading}
                isCompleted={isCompleted}
                isFailed={isFailed}
                canUpload={canUpload}
                onFileSelect={selectFile}
                onClear={clearFile}
                onUpload={startUpload}
                onRetry={retryUpload}
              />
            </Box>
          </Box>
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
  fontFamily: uploadBodyFont,
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale',
  textRendering: 'optimizeLegibility',

  backgroundImage: (theme) =>
    `radial-gradient(circle at 50% 0%, ${alpha(
      theme.palette.primary.main,
      theme.palette.mode === 'dark' ? 0.16 : 0.085
    )} 0%, transparent 34%),
    radial-gradient(circle at 100% 60%, ${alpha(
      theme.palette.info.main,
      theme.palette.mode === 'dark' ? 0.08 : 0.045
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

const uploadFrameSx = {
  position: 'relative',
  width: '100%',
  maxWidth: 860,
  mx: 'auto',

  mt: {
    xs: 1,
    md: 2,
  },
};

const uploadGlowSx = {
  position: 'absolute',

  inset: {
    xs: -6,
    sm: -10,
  },

  borderRadius: 6,

  background: (theme) =>
    `linear-gradient(
      135deg,
      ${alpha(theme.palette.primary.main, 0.22)},
      ${alpha(theme.palette.info.main, 0.1)},
      transparent 70%
    )`,

  filter: 'blur(18px)',
  opacity: 0.72,
  pointerEvents: 'none',
};

const uploadContentSx = {
  position: 'relative',

  p: {
    xs: 1,
    sm: 1.5,
  },

  bgcolor: 'background.paper',
  color: 'text.primary',

  border: '1px solid',
  borderColor: 'divider',
  borderRadius: 5,

  boxShadow: (theme) =>
    theme.palette.mode === 'dark'
      ? '0 28px 85px rgba(0, 0, 0, 0.4)'
      : '0 28px 85px rgba(15, 23, 42, 0.12)',
};

const themeScopeSx = {
  color: 'text.primary',
  fontFamily: uploadBodyFont,

  /* Đồng bộ font nội dung */
  '& .MuiTypography-body1, & .MuiTypography-body2, & .MuiTypography-caption, & .MuiLink-root, & .MuiBreadcrumbs-root, & .MuiInputBase-root, & .MuiFormLabel-root, & .MuiChip-root, & p, & span, & a, & input, & textarea, & label':
    {
      fontFamily: `${uploadBodyFont} !important`,
      fontFeatureSettings: '"kern" 1, "liga" 1, "calt" 1',
    },

  /* Đồng bộ font tiêu đề và nút */
  '& h1, & h2, & h3, & h4, & h5, & h6, & .MuiTypography-h1, & .MuiTypography-h2, & .MuiTypography-h3, & .MuiTypography-h4, & .MuiTypography-h5, & .MuiTypography-h6, & .MuiButton-root, & .MuiCardHeader-title':
    {
      fontFamily: `${uploadDisplayFont} !important`,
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

    borderColor: (theme) =>
      `${theme.palette.divider} !important`,

    borderRadius: '18px !important',
    boxShadow: 'none !important',
  },

  /* Toàn bộ Typography chính */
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

  '& .MuiTypography-body1': {
    letterSpacing: '-0.005em',
    lineHeight: 1.65,
  },

  /* Tiêu đề và label viết bằng HTML thường trong UploadCard */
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

  /* Nội dung phụ viết bằng p */
  '& p': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
  },

  /* List và card header */
  '& .MuiListItemText-primary, & .MuiCardHeader-title': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
    fontFamily: `${uploadDisplayFont} !important`,
    fontWeight: '750 !important',
    letterSpacing: '-0.018em',
  },

  '& .MuiListItemText-secondary, & .MuiCardHeader-subheader': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
    fontFamily: `${uploadBodyFont} !important`,
    letterSpacing: '-0.004em',
  },

  /* Trạng thái lỗi và thành công */
  '& .MuiTypography-colorError': {
    color: (theme) =>
      `${theme.palette.error.main} !important`,
  },

  '& .MuiTypography-colorSuccess': {
    color: (theme) =>
      `${theme.palette.success.main} !important`,
  },

  '& .MuiAlert-root': {
    color: 'inherit',
    fontFamily: uploadBodyFont,
  },

  '& .MuiAlert-root .MuiTypography-root': {
    color: 'inherit !important',
  },

  '& .MuiAlert-root .MuiTypography-body2': {
    fontFamily: `${uploadDisplayFont} !important`,
    fontWeight: '700 !important',
    letterSpacing: '-0.01em',
  },

  /* Button */
  '& .MuiButton-root': {
    minHeight: 44,
    borderRadius: '12px',
    textTransform: 'none',
    fontWeight: 800,
    fontFamily: `${uploadDisplayFont} !important`,
    letterSpacing: '-0.01em',
  },

  /* Nút contained giữ đúng màu tương phản */
  '& .MuiButton-contained': {
    color: (theme) =>
      `${theme.palette.primary.contrastText} !important`,
  },

  '& .MuiButton-contained .MuiSvgIcon-root': {
    color: 'inherit !important',
  },

  /* Nút outlined không bị chìm ở dark mode */
  '& .MuiButton-outlined': {
    color: (theme) =>
      `${theme.palette.mode === 'dark'
        ? theme.palette.common.white
        : theme.palette.text.primary} !important`,

    borderColor: (theme) =>
      `${theme.palette.mode === 'dark'
        ? alpha(theme.palette.common.white, 0.38)
        : theme.palette.divider} !important`,
  },

  '& .MuiButton-outlined:hover': {
    bgcolor: (theme) =>
      theme.palette.mode === 'dark'
        ? alpha(theme.palette.common.white, 0.08)
        : alpha(theme.palette.common.black, 0.04),

    borderColor: (theme) =>
      `${theme.palette.mode === 'dark'
        ? alpha(theme.palette.common.white, 0.65)
        : theme.palette.text.primary} !important`,
  },

  '& .MuiButton-outlined .MuiSvgIcon-root': {
    color: 'inherit !important',
  },

  /* Input */
  '& .MuiInputBase-root': {
    bgcolor: 'background.paper',
    color: 'text.primary',
    borderRadius: '12px',
    fontFamily: uploadBodyFont,
  },

  '& .MuiInputBase-input': {
    color: (theme) =>
      `${theme.palette.text.primary} !important`,
    fontFamily: `${uploadBodyFont} !important`,
    letterSpacing: '-0.004em',
  },

  '& .MuiInputBase-input::placeholder': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
    opacity: 1,
  },

  '& .MuiInputLabel-root, & .MuiFormLabel-root': {
    color: (theme) =>
      `${theme.palette.text.secondary} !important`,
    fontFamily: `${uploadBodyFont} !important`,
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

  /* Upload zone */
  '& [class*="dropzone"], & [class*="upload-area"], & [class*="uploadArea"]':
    {
      color: (theme) =>
        `${theme.palette.text.primary} !important`,

      borderColor: (theme) =>
        `${theme.palette.divider} !important`,

      backgroundColor: (theme) =>
        `${alpha(
          theme.palette.background.paper,
          theme.palette.mode === 'dark' ? 0.72 : 0.9
        )} !important`,

      fontFamily: `${uploadBodyFont} !important`,
    },

  '& [class*="dropzone"] h1, & [class*="dropzone"] h2, & [class*="dropzone"] h3, & [class*="upload-area"] h1, & [class*="upload-area"] h2, & [class*="upload-area"] h3, & [class*="uploadArea"] h1, & [class*="uploadArea"] h2, & [class*="uploadArea"] h3':
    {
      fontFamily: `${uploadDisplayFont} !important`,
      fontWeight: '750 !important',
      letterSpacing: '-0.022em',
    },

  /* Chip nếu UploadCard có trạng thái */
  '& .MuiChip-root': {
    fontFamily: `${uploadBodyFont} !important`,
    fontWeight: 700,
    letterSpacing: '-0.004em',
  },

  /* Icon mặc định */
  '& .MuiSvgIcon-root': {
    color: 'inherit',
  },

  /* Progress */
  '& .MuiLinearProgress-root': {
    height: 9,
    borderRadius: 99,
    bgcolor: 'action.hover',
  },

  '& .MuiLinearProgress-bar': {
    borderRadius: 99,
  },

  /* Tooltip */
  '& .MuiTooltip-tooltip': {
    fontFamily: `${uploadBodyFont} !important`,
    letterSpacing: '-0.004em',
  },
};

export default UploadPage;
