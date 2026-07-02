import Box from '@mui/material/Box';
import PageHeader from '../../components/PageHeader/PageHeader';
import UploadCard from '../../features/upload/components/UploadCard';
import useUpload from '../../features/upload/hooks/useUpload';
import { ROUTES } from '../../constants/routes';
import { useLanguage } from '../../contexts/LanguageContext';

/**
 * UploadPage
 * Thin assembly page. All state comes from the useUpload hook.
 *
 * Future API integration:
 *   Modify useUpload.startUpload() to call uploadService.uploadDiagram().
 *   This file does NOT need to change.
 */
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
    <Box>
      <PageHeader
        title={t('upload.pageTitle')}
        subtitle={t('upload.pageSubtitle')}
        breadcrumbs={[
          { label: t('navigation.dashboard') || 'Home', href: ROUTES.DASHBOARD },
          { label: t('navigation.uploadDiagram') || 'Upload Diagram' },
        ]}
      />

      {/* Centered upload card — max 760px so it reads as a focused form */}
      <Box sx={{ maxWidth: 760, mx: 'auto' }}>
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
  );
};

export default UploadPage;
