import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import SearchIcon from '@mui/icons-material/Search';

const FindingsList = ({ findingsList }) => {
  if (!findingsList) return null;

  const { strengths = [], assumptions = [], findings = [] } = findingsList;

  if (strengths.length === 0 && assumptions.length === 0 && findings.length === 0) {
    return null;
  }

  const parseMaybeJson = (value) => {
    if (!value) return null;

    if (typeof value === 'object') {
      return value;
    }

    if (typeof value === 'string') {
      try {
        const parsed = JSON.parse(value);
        if (typeof parsed === 'object' && parsed !== null) {
          return parsed;
        }
        return { issue: value };
      } catch {
        return { issue: value };
      }
    }

    return null;
  };

  const ListGroup = ({ title, icon, items, iconColor }) => {
    if (!items || items.length === 0) return null;
    return (
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          {icon}
          <Typography variant="subtitle1" fontWeight={700}>{title}</Typography>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {items.map((item, i) => {
            const parsed = parseMaybeJson(item);
            if (!parsed) return null;

            return (
              <Box key={i} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                <Box sx={{ mt: 0.75, width: 6, height: 6, borderRadius: '50%', bgcolor: iconColor, flexShrink: 0 }} />
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                  {parsed.issue ? (
                    <>
                      <Typography variant="body2" color="text.primary"><strong>Vấn đề:</strong> {parsed.issue}</Typography>
                      {parsed.pillar && <Typography variant="body2" color="text.secondary"><strong>Trụ cột:</strong> {parsed.pillar}</Typography>}
                      {parsed.severity && <Typography variant="body2" color="text.secondary"><strong>Mức độ:</strong> {parsed.severity}</Typography>}
                      {parsed.evidence && <Typography variant="body2" color="text.secondary"><strong>Bằng chứng:</strong> {parsed.evidence}</Typography>}
                      {parsed.recommendation && <Typography variant="body2" color="text.secondary"><strong>Khuyến nghị:</strong> {parsed.recommendation}</Typography>}
                    </>
                  ) : (
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                      {typeof item === 'string' ? item : (parsed.message || parsed.title || parsed.description || 'Không có thông tin chi tiết')}
                    </Typography>
                  )}
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    );
  };

  return (
    <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none', height: '100%' }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
          <SearchIcon sx={{ color: 'primary.main' }} />
          <Typography variant="h6" fontWeight={700}>Phân tích chi tiết</Typography>
        </Box>
        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <ListGroup
              title="Điểm mạnh (Strengths)"
              icon={<CheckCircleIcon sx={{ color: 'success.main', fontSize: 20 }} />}
              items={strengths}
              iconColor="success.main"
            />
            <ListGroup
              title="Giả định (Assumptions)"
              icon={<SearchIcon sx={{ color: 'info.main', fontSize: 20 }} />}
              items={assumptions}
              iconColor="info.main"
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <ListGroup
              title="Phát hiện (Findings)"
              icon={<WarningIcon sx={{ color: 'warning.main', fontSize: 20 }} />}
              items={findings}
              iconColor="warning.main"
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default FindingsList;
