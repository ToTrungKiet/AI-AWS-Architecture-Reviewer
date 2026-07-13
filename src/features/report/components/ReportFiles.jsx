import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description';
import Grid from '@mui/material/Grid';
import { useLanguage } from '../../../contexts/LanguageContext';

const ReportFiles = ({ reportFiles }) => {
  const { t } = useLanguage();

  if (!reportFiles || (!reportFiles.pdfReportKey && !reportFiles.pdfReportBucket)) {
    return null; // hide if no data
  }

  return (
    <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
          <DescriptionIcon sx={{ color: 'primary.main' }} />
          <Typography variant="h6" fontWeight={700}>Báo cáo đính kèm</Typography>
        </Box>
        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
             <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, p: 2, bgcolor: 'action.hover', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
               <PictureAsPdfIcon sx={{ color: 'error.main', fontSize: 40 }} />
               <Box>
                 <Typography variant="subtitle2" fontWeight={700}>PDF Report</Typography>
                 <Typography variant="caption" color="text.secondary" display="block">Bucket: {reportFiles.pdfReportBucket || 'N/A'}</Typography>
                 <Typography variant="caption" color="text.secondary" display="block" sx={{ wordBreak: 'break-all' }}>Key: {reportFiles.pdfReportKey || 'N/A'}</Typography>
               </Box>
             </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default ReportFiles;
