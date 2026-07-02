import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import StatusBadge from '../../../components/StatusBadge/StatusBadge';
import { formatDateTime } from '../../../utils/formatters';

import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * ReviewInfoCard
 * Displays the mock review metadata in a clean key/value list.
 */
const ReviewInfoCard = ({ review, isCompleted, isFailed }) => {
  const { t, currentLanguage } = useLanguage();
  const getStatus = () => {
    if (isCompleted) return 'completed';
    if (isFailed) return 'failed';
    return 'analyzing';
  };

  const rows = [
    { label: t('progress.reviewId') || t('history.reviewId') || 'Review ID', value: review.reviewId || 'N/A' },
    { label: t('progress.fileName') || t('history.fileName') || 'File Name', value: review.fileName || 'N/A' },
    { label: t('progress.fileType') || t('upload.fileType') || 'File Type', value: review.fileType || 'N/A' },
    { label: t('progress.fileSize') || t('upload.fileSize') || 'File Size', value: review.fileSize || 'N/A' },
    { label: t('progress.uploadDate') || t('history.uploadDate') || 'Upload Time', value: review.uploadTime || review.uploadDate ? formatDateTime(review.uploadTime || review.uploadDate, currentLanguage) : 'N/A' },
    { label: t('progress.architectureType') || 'Architecture Type', value: review.architectureType || 'N/A' },
    {
      label: t('history.status') || 'Status',
      value: <StatusBadge status={review.status || getStatus()} />,
    },
  ];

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
      <CardHeader
        title={
          <Typography variant="h6" fontWeight={600} fontSize="1rem">
            {t('progress.reviewInfo') || 'Review Information'}
          </Typography>
        }
        sx={{ pb: 0 }}
      />
      <CardContent sx={{ pt: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {rows.map((row, i) => (
            <Box key={row.label}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  py: 1.5,
                  gap: 2,
                  flexWrap: 'wrap',
                }}
              >
                <Typography variant="body2" color="text.secondary" fontWeight={500} sx={{ flexShrink: 0 }}>
                  {row.label}
                </Typography>
                {typeof row.value === 'string' ? (
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      title={row.value}
                      sx={{ 
                        textAlign: 'right', 
                        maxWidth: '65%', 
                        wordBreak: 'break-word', 
                        overflowWrap: 'anywhere' 
                      }}
                    >
                    {row.value}
                  </Typography>
                ) : (
                  row.value
                )}
              </Box>
              {i < rows.length - 1 && <Divider />}
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default ReviewInfoCard;
