import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { useLanguage } from '../../../contexts/LanguageContext';

/**
 * AIAnalysisSummary
 * Executive summary card — mirrors the output of an Amazon Bedrock analysis.
 */
const AIAnalysisSummary = ({ summary }) => {
  const { t } = useLanguage();

  if (!summary) {
    return (
      <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Typography variant="body2" color="text.secondary">
            {t('common.noDataAvailable') || 'AI analysis not yet available.'}
          </Typography>
        </CardContent>
      </Card>
    );
  }

  const executiveSummary = summary.executive_summary || '';
  const architectureSummary = summary.architecture_summary || '';
  const conclusion = summary.conclusion || '';
  const overallComment = summary.overall_comment || '';

  const hasData = executiveSummary || architectureSummary || conclusion || overallComment;

  return (
    <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
          <AutoAwesomeIcon sx={{ color: 'primary.main' }} />
          <Typography variant="h6" fontWeight={700}>{t('report.aiSummaryTitle')}</Typography>
          <Chip label={t('report.poweredByBedrock')} size="small" color="primary" variant="outlined" sx={{ ml: 'auto', fontWeight: 600 }} />
        </Box>
        <Divider sx={{ mb: 3 }} />

        {hasData ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {executiveSummary && (
              <Box>
                <Typography variant="subtitle2" color="text.secondary" fontWeight={700} gutterBottom>
                  Tóm tắt điều hành
                </Typography>
                <Typography variant="body1" color="text.primary" sx={{ lineHeight: 1.7 }}>
                  {executiveSummary}
                </Typography>
              </Box>
            )}

            {architectureSummary && (
              <Box>
                <Typography variant="subtitle2" color="text.secondary" fontWeight={700} gutterBottom>
                  Tổng quan kiến trúc
                </Typography>
                <Typography variant="body1" color="text.primary" sx={{ lineHeight: 1.7 }}>
                  {architectureSummary}
                </Typography>
              </Box>
            )}

            {conclusion && (
              <Box>
                <Typography variant="subtitle2" color="text.secondary" fontWeight={700} gutterBottom>
                  Kết luận
                </Typography>
                <Typography variant="body1" color="text.primary" sx={{ lineHeight: 1.7 }}>
                  {conclusion}
                </Typography>
              </Box>
            )}
            
            {!executiveSummary && !architectureSummary && !conclusion && overallComment && (
              <Box>
                <Typography variant="subtitle2" color="text.secondary" fontWeight={700} gutterBottom>
                  Nhận xét chung
                </Typography>
                <Typography variant="body1" color="text.primary" sx={{ lineHeight: 1.7 }}>
                  {overallComment}
                </Typography>
              </Box>
            )}
          </Box>
        ) : (
          <Typography variant="body2" color="text.secondary">
            {t('common.noDataAvailable') || 'Chưa có dữ liệu'}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default AIAnalysisSummary;
