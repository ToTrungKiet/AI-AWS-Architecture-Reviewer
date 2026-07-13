import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';

const CostEstimate = ({ costEstimate }) => {
  if (!costEstimate || (!costEstimate.estimatedMonthlyCost && (!costEstimate.breakdown || costEstimate.breakdown.length === 0))) {
    return null; // hide if no data
  }

  const breakdown = Array.isArray(costEstimate.breakdown) ? costEstimate.breakdown : [];
  const currency = costEstimate.currency || 'USD';

  const safeText = (value, fallback = 'N/A') => {
    return value === undefined || value === null || value === '' ? fallback : String(value);
  };

  const formatCurrency = (value) => {
    if (value === null || value === undefined || value === '') return 'N/A';
    const numberValue = Number(value);
    if (!Number.isFinite(numberValue)) return 'N/A';
    return `$${numberValue.toFixed(3)}`;
  };

  const formatAllocation = (item) => {
    if (item?.assumption) return item.assumption;

    const quantity = item?.monthly_quantity;
    const unit = item?.unit;

    if (quantity !== null && quantity !== undefined && unit) {
      return `${quantity} ${unit}`;
    }

    return 'N/A';
  };

  return (
    <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none', height: '100%' }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
          <MonetizationOnIcon sx={{ color: 'success.main' }} />
          <Typography variant="h6" fontWeight={700}>Ước tính chi phí</Typography>
        </Box>
        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ p: 2, bgcolor: 'success.light', borderRadius: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <Typography variant="caption" color="success.dark" fontWeight={700} gutterBottom>
                Ước tính hàng tháng
              </Typography>
              <Typography variant="h4" color="success.dark" fontWeight={800}>
                {costEstimate.estimatedMonthlyCost || 'N/A'} <Typography component="span" variant="h6">{currency}</Typography>
              </Typography>
              {costEstimate.pricingMethod && (
                <Typography variant="caption" color="success.dark" sx={{ mt: 1 }}>
                  Phương pháp: {costEstimate.pricingMethod}
                </Typography>
              )}
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 8 }}>
            {costEstimate.importantNote && (
              <Box sx={{ p: 2, bgcolor: 'info.light', borderRadius: 2, mb: 2 }}>
                <Typography variant="body2" color="info.dark">
                  <strong>Lưu ý:</strong> {costEstimate.importantNote}
                </Typography>
              </Box>
            )}
            
            {costEstimate.costAiReview?.comment && (
              <Box sx={{ p: 2, bgcolor: 'action.hover', borderRadius: 2 }}>
                <Typography variant="body2" color="text.secondary" fontWeight={600} gutterBottom>
                  Nhận xét AI
                </Typography>
                <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                  {costEstimate.costAiReview.comment}
                </Typography>
                <Box sx={{ mt: 1 }}>
                  {Array.isArray(costEstimate.costAiReview.optimizationOpportunities) && costEstimate.costAiReview.optimizationOpportunities.map((opp, idx) => (
                    <Chip key={idx} label={opp} size="small" color="success" variant="outlined" sx={{ mr: 1, mb: 1 }} />
                  ))}
                </Box>
              </Box>
            )}
          </Grid>
        </Grid>

        {breakdown.length > 0 && (
          <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 2 }}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: 'action.hover' }}>
                  <TableCell><Typography variant="caption" fontWeight={700}>Dịch vụ</Typography></TableCell>
                  <TableCell><Typography variant="caption" fontWeight={700}>Phân bổ</Typography></TableCell>
                  <TableCell align="right"><Typography variant="caption" fontWeight={700}>Chi phí ước tính</Typography></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {breakdown.map((row, index) => {
                  return (
                    <TableRow key={`${row.service || 'service'}-${index}`}>
                      <TableCell><Typography variant="body2" fontWeight={600}>{safeText(row.service)}</Typography></TableCell>
                      <TableCell><Typography variant="body2" color="text.secondary">{formatAllocation(row)}</Typography></TableCell>
                      <TableCell align="right">
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 1 }}>
                          {row.status && (
                            <Chip 
                              label={row.status} 
                              size="small" 
                              variant="outlined" 
                              color={row.status === 'ESTIMATED' ? 'success' : row.status === 'PRICE_NOT_FOUND' ? 'warning' : 'default'}
                              sx={{ fontSize: '0.65rem', height: 20 }}
                            />
                          )}
                          <Typography variant="body2" fontWeight={600}>{formatCurrency(row.estimated_monthly_cost)}</Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </CardContent>
    </Card>
  );
};

export default CostEstimate;
